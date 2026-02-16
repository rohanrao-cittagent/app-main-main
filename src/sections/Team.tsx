import { motion } from 'framer-motion';
import { Linkedin, Twitter, Github } from 'lucide-react';
import ImageLoader from '@/components/ImageLoader';

const team = [
    {
        name: 'Dr. Sarah Chen',
        role: 'Chief AI Architect',
        description: 'Specialist in industrial neural networks with 15+ years of experience in autonomous manufacturing.',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop',
        social: { linkedin: '#', twitter: '#' }
    },
    {
        name: 'Marcus Thorne',
        role: 'Operations Director',
        description: 'Former head of efficiency at a Tier-1 automotive plant. Expert in Lean 4.0 methodologies.',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop',
        social: { linkedin: '#', twitter: '#' }
    },
    {
        name: 'Elena Rodriguez',
        role: 'Lead Data Engineer',
        description: 'Expert in real-time edge computing and low-latency data streams for industrial IoT.',
        image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop',
        social: { linkedin: '#', github: '#' }
    }
];

export default function Team() {
    return (
        <section id="team" className="relative py-24 lg:py-32 overflow-hidden">
            <div className="section-content relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="heading-2 text-white mb-6"
                    >
                        Meet the Minds Behind <span className="text-gradient">Cittagent</span>
                    </motion.h2>
                    <p className="body-large text-white/60">
                        Our team brings together decades of expertise in artificial intelligence,
                        industrial automation, and manufacturing excellence.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {team.map((member, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative"
                        >
                            <div className="glass-enhanced rounded-3xl p-6 border border-white/10 hover:border-cyan-400/30 transition-all duration-500">
                                <div className="relative aspect-square rounded-2xl overflow-hidden mb-6">
                                    <ImageLoader
                                        src={member.image}
                                        alt={member.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#020c1b]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 gap-4">
                                        {member.social.linkedin && (
                                            <a href={member.social.linkedin} className="p-2 bg-white/10 backdrop-blur rounded-full hover:bg-cyan-500/50 transition-colors">
                                                <Linkedin className="w-5 h-5 text-white" />
                                            </a>
                                        )}
                                        {member.social.twitter && (
                                            <a href={member.social.twitter} className="p-2 bg-white/10 backdrop-blur rounded-full hover:bg-cyan-500/50 transition-colors">
                                                <Twitter className="w-5 h-5 text-white" />
                                            </a>
                                        )}
                                        {member.social.github && (
                                            <a href={member.social.github} className="p-2 bg-white/10 backdrop-blur rounded-full hover:bg-cyan-500/50 transition-colors">
                                                <Github className="w-5 h-5 text-white" />
                                            </a>
                                        )}
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">
                                    {member.name}
                                </h3>
                                <p className="text-cyan-400 text-sm font-medium mb-4">{member.role}</p>
                                <p className="text-white/60 text-sm leading-relaxed">
                                    {member.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
