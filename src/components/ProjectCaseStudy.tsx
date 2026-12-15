'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  ExternalLink,
  Github,
  Layers,
  Server,
  X,
} from 'lucide-react';

export type CaseStudyLink = {
  label: string;
  href: string;
  kind?: 'primary' | 'secondary' | 'github';
};

export type CaseStudyData = {
  eyebrow: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  tags: string[];
  coverImage: string;
  coverAlt: string;
  overviewTitle?: string;
  overview: string[];
  quickFacts: { label: string; value: string }[];
  featureGroups: { title: string; items: string[] }[];
  architecture?: {
    title: string;
    description: string;
    services?: { name: string; role: string }[];
    notes?: string[];
  };
  stack: { category: string; items: string[] }[];
  gallery?: { src: string; alt: string; caption?: string }[];
  links?: CaseStudyLink[];
  linksNote?: string;
};

const featureIcons = [Layers, Database, Cpu, Server, CheckCircle2];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55 },
  },
};

export default function ProjectCaseStudy({ data }: { data: CaseStudyData }) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/20 backdrop-blur-md border-b border-gray-700/30 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <motion.a
              href="/"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-2 text-white hover:text-blue-300 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-xl font-bold">Back to Portfolio</span>
            </motion.a>
            <a
              href="/#projects"
              className="text-sm text-gray-300 hover:text-white transition-colors"
            >
              All Projects
            </a>
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="mb-6">
              <span className="px-4 py-2 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-full text-blue-300 text-sm">
                {data.eyebrow}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6 text-white">
              {data.title}{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                {data.titleHighlight}
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              {data.subtitle}
            </p>
            <div className="flex justify-center flex-wrap gap-3">
              {data.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 bg-blue-600/20 border border-blue-500/30 text-blue-300 rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Cover image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mb-16"
          >
            <div className="relative overflow-hidden rounded-2xl border border-gray-700/40 bg-gray-900/40 shadow-2xl">
              <img
                src={data.coverImage}
                alt={data.coverAlt}
                className="w-full max-h-[560px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none"></div>
            </div>
          </motion.div>

          {/* Overview + quick facts */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid lg:grid-cols-5 gap-8 mb-20"
          >
            <motion.div
              variants={itemVariants}
              className="lg:col-span-3 bg-gray-900/40 backdrop-blur-sm border border-gray-700/40 rounded-2xl p-6 sm:p-8"
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center mr-4">
                  <Layers className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">
                  {data.overviewTitle || 'Project Overview'}
                </h2>
              </div>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                {data.overview.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="lg:col-span-2 bg-gray-900/40 backdrop-blur-sm border border-gray-700/40 rounded-2xl p-6 sm:p-8"
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-600 to-blue-700 rounded-xl flex items-center justify-center mr-4">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white">At a Glance</h2>
              </div>
              <dl className="space-y-4">
                {data.quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col border-b border-gray-700/40 pb-3 last:border-0 last:pb-0"
                  >
                    <dt className="text-xs uppercase tracking-wider text-gray-500 mb-1">
                      {fact.label}
                    </dt>
                    <dd className="text-white font-medium">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </motion.div>

          {/* Feature groups */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                What I Built
              </h2>
              <p className="text-gray-400 text-lg">
                Core capabilities and engineering highlights
              </p>
            </div>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-6"
            >
              {data.featureGroups.map((group, index) => {
                const Icon = featureIcons[index % featureIcons.length];
                return (
                  <motion.div
                    key={group.title}
                    variants={itemVariants}
                    className="bg-gray-900/40 backdrop-blur-sm border border-gray-700/40 rounded-2xl p-6 hover:bg-gray-800/50 transition-all duration-300"
                  >
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center mr-3 shrink-0">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-white">{group.title}</h3>
                    </div>
                    <ul className="space-y-2.5 text-gray-300 text-sm leading-relaxed">
                      {group.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start">
                          <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-3 mt-2 shrink-0"></span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Architecture */}
          {data.architecture && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-20"
            >
              <div className="bg-gray-900/40 backdrop-blur-sm border border-gray-700/40 rounded-2xl p-6 sm:p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center mr-4">
                    <Server className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white">
                    {data.architecture.title}
                  </h2>
                </div>
                <p className="text-gray-300 leading-relaxed mb-6">
                  {data.architecture.description}
                </p>
                {data.architecture.services && (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                    {data.architecture.services.map((service) => (
                      <div
                        key={service.name}
                        className="bg-gray-800/50 border border-gray-700/40 rounded-xl p-4"
                      >
                        <div className="text-sm font-semibold text-blue-300 mb-1 break-words">
                          {service.name}
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                          {service.role}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
                {data.architecture.notes && (
                  <ul className="space-y-2.5 text-gray-300 text-sm leading-relaxed">
                    {data.architecture.notes.map((note, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 mr-3 mt-0.5 shrink-0" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          )}

          {/* Tech stack */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Technology Stack
              </h2>
              <p className="text-gray-400 text-lg">
                Tools and technologies powering this project
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {data.stack.map((group) => (
                <div
                  key={group.category}
                  className="bg-gray-900/40 backdrop-blur-sm border border-gray-700/40 rounded-2xl p-5"
                >
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 bg-white/10 text-white/85 rounded-full text-sm"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Gallery */}
          {data.gallery && data.gallery.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-20"
            >
              <div className="text-center mb-10">
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Gallery
                </h2>
                <p className="text-gray-400 text-lg">
                  Screens and visuals from the product
                </p>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {data.gallery.map((image, index) => (
                  <motion.div
                    key={image.src + index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    viewport={{ once: true }}
                    className="group bg-gray-900/40 backdrop-blur-sm border border-gray-700/40 rounded-2xl p-4 hover:bg-gray-800/50 transition-all duration-300 cursor-pointer relative"
                    onClick={() => setSelectedImage(image.src)}
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full rounded-lg shadow-lg group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    {image.caption && (
                      <p className="text-gray-400 text-sm mt-3 px-1">{image.caption}</p>
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 rounded-2xl flex items-center justify-center pointer-events-none">
                      <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-medium">
                        Click to enlarge
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            {data.links && data.links.length > 0 && (
              <div className="flex justify-center flex-wrap gap-4 mb-4">
                {data.links.map((link) => {
                  const isPrimary = link.kind === 'primary';
                  const isGithub = link.kind === 'github';
                  const Icon = isGithub ? Github : isPrimary ? ArrowRight : ExternalLink;
                  return (
                    <a
                      key={link.href + link.label}
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className={
                        isPrimary
                          ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-full hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl'
                          : 'border-2 border-gray-500/50 text-white px-8 py-4 rounded-full hover:bg-gray-800/30 transition-all duration-300 flex items-center space-x-2'
                      }
                    >
                      <Icon className="w-5 h-5" />
                      <span>{link.label}</span>
                    </a>
                  );
                })}
              </div>
            )}
            {data.linksNote && (
              <p className="text-gray-500 text-sm mb-6">{data.linksNote}</p>
            )}
            <div className="flex justify-center">
              <a
                href="/"
                className="border-2 border-gray-500/50 text-white px-8 py-4 rounded-full hover:bg-gray-800/30 transition-all duration-300 flex items-center space-x-2"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Portfolio</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Image modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative max-w-7xl max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
              aria-label="Close image"
            >
              <X size={32} />
            </button>
            <img
              src={selectedImage}
              alt="Project screenshot enlarged"
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            />
          </motion.div>
        </div>
      )}
    </div>
  );
}
