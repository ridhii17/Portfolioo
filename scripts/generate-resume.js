import { jsPDF } from 'jspdf'
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const readJson = (file) => JSON.parse(readFileSync(resolve(root, file), 'utf8'))
const profile = readJson('src/data/profile.json')
const projects = readJson('src/data/projects.json')
const skills = readJson('src/data/skills.json')
const doc = new jsPDF({ unit: 'pt', format: 'letter', compress: true })
const W = 612
const H = 792
const M = 48
const CW = W - M * 2
const ink = [22, 26, 43]
const muted = [83, 92, 111]
const faint = [123, 131, 148]
const purple = [123, 80, 213]
const rule = [223, 225, 232]
let y = 0

function heading(label) {
  y += 11
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(8)
  doc.setTextColor(...purple)
  doc.text(label.toUpperCase(), M, y, { charSpace: 1 })
  y += 7
  doc.setDrawColor(...rule)
  doc.setLineWidth(.65)
  doc.line(M, y, W - M, y)
  y += 13
}

function paragraph(text, { size = 8.2, color = muted, leading = 11, width = CW } = {}) {
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(size)
  doc.setTextColor(...color)
  const lines = doc.splitTextToSize(text, width)
  doc.text(lines, M, y)
  y += lines.length * leading
}

// Dark identity band
doc.setFillColor(12, 16, 32)
doc.rect(0, 0, W, 132, 'F')
doc.setFillColor(...purple)
doc.rect(0, 0, 5, 132, 'F')
doc.setFont('helvetica', 'bold')
doc.setFontSize(29)
doc.setTextColor(248, 248, 251)
doc.text(profile.name, M, 45)
doc.setFont('helvetica', 'normal')
doc.setFontSize(10)
doc.setTextColor(199, 203, 218)
doc.text('Computer Science Engineering Student  |  Aspiring Software Developer', M, 65)
doc.setFontSize(8)
doc.setTextColor(194, 180, 235)
doc.text(profile.email, M, 94, { url: `mailto:${profile.email}` })
doc.setTextColor(112, 119, 143)
doc.text('|', M + 138, 94)
doc.setTextColor(194, 180, 235)
doc.text('GitHub', M + 151, 94, { url: profile.github })
doc.setTextColor(112, 119, 143)
doc.text('|', M + 198, 94)
doc.setTextColor(194, 180, 235)
doc.text('LinkedIn', M + 211, 94, { url: profile.linkedin })
doc.setFontSize(8)
doc.setTextColor(139, 146, 167)
doc.text('B.Tech CSE  /  Class of 2028', W - M, 115, { align: 'right' })

y = 157
heading('Profile')
paragraph('Computer Science and Engineering student at Baba Banda Singh Bahadur Engineering College, graduating in 2028. Interested in software development, artificial intelligence, web development, game development, and solving problems through code. Learning by building and looking forward to opportunities to contribute and grow.')

heading('Education')
doc.setFont('helvetica', 'bold')
doc.setFontSize(9.7)
doc.setTextColor(...ink)
doc.text(profile.education.degree, M, y)
doc.setFont('helvetica', 'normal')
doc.setFontSize(8.2)
doc.setTextColor(...muted)
doc.text(`Expected graduation: ${profile.education.graduation}`, W - M, y, { align: 'right' })
y += 13
paragraph(`${profile.education.branch}  |  ${profile.education.institution}`, { size: 8, leading: 10 })
paragraph(`CGPA: ${profile.education.cgpa || 'Add actual CGPA'}`, { size: 7.6, color: faint, leading: 10 })

heading('Selected projects')
for (const project of projects) {
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(8.8)
  doc.setTextColor(...ink)
  doc.text(project.name, M, y, { url: project.repository })
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(7.1)
  doc.setTextColor(...purple)
  doc.text(project.tags.join('  /  '), W - M, y, { align: 'right' })
  y += 11
  paragraph(project.description, { size: 7.7, leading: 9.7, width: CW - 15 })
  y += 3
}

heading('Technical skills')
const categories = [
  ['Programming', skills.filter(skill => skill.category === 'Programming')],
  ['Frontend', skills.filter(skill => skill.category === 'Frontend')],
  ['Backend', skills.filter(skill => skill.category === 'Backend')],
  ['Tools', skills.filter(skill => skill.category === 'Tools')],
]
for (const [label, items] of categories) {
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(8)
  doc.setTextColor(...ink)
  doc.text(`${label}:`, M, y)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(...muted)
  doc.text(items.map(item => item.name).join(', '), M + 84, y)
  y += 12
}

const footerY = H - 30
doc.setDrawColor(...rule)
doc.setLineWidth(.65)
doc.line(M, footerY - 9, W - M, footerY - 9)
doc.setFont('helvetica', 'normal')
doc.setFontSize(7)
doc.setTextColor(...faint)
doc.text('Designed and developed by Ridhi Puri', M, footerY)
doc.text('github.com/ridhii17', W - M, footerY, { align: 'right', url: profile.github })

if (y > footerY - 18) throw new Error(`Resume content overflowed the page at y=${y}.`)
const output = resolve(root, 'public/Ridhi-Puri-Resume.pdf')
writeFileSync(output, Buffer.from(doc.output('arraybuffer')))
console.log(`Created ${output}`)
