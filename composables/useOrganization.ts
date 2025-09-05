// composables/useOrganization.ts
import { computed, watch } from 'vue'

export interface Organization {
  id: string
  name: string
  displayName: string
  theme: {
    primary: string
    accent: string
  }
  content: {
    es: OrganizationContent
    en: OrganizationContent
  }
}

export interface OrganizationContent {
  hero: {
    greeting: string
    name: string
    subtitle: string
    description: string
    viewProjects: string
    contact: string
    scrollDown: string
  }
  about: {
    title: string
    description: string
    skills: string[]
  }
  services: {
    title: string
    subtitle: string
    items: Service[]
  }
  projects: {
    title: string
    items: Project[]
  }
  experience: {
    title: string
    items: Experience[]
  }
  contact: {
    title: string
    description: string
    email: string
    phone: string
  }
}

export interface Service {
  title: string
  description: string
  features: string[]
  icon?: string
}

export interface Project {
  title: string
  description: string
  tech: string[]
  link?: string
  github?: string
  image?: string
}

export interface Experience {
  title: string
  company: string
  period: string
  description: string
}

export const organizations: Organization[] = [
  // ... todo tu array de organizations aquí ...
  {
    id: 'firesparx',
    name: 'firesparx',
    displayName: 'FireSparx',
    theme: {
      primary: 'red',
      accent: 'orange'
    },
    content: {
      es: {
        hero: {
          greeting: 'Fire Protection',
          name: 'Systems',
          subtitle: 'Professional installation of fire detection and suppression systems',
          description: 'We protect lives and properties with state-of-the-art fire protection systems. Certified with over 10 years of experience.',
          viewProjects: 'View Projects',
          contact: 'Get Free Quote',
          scrollDown: 'Learn More'
        },
        about: {
          title: 'About Us',
          description: 'Leading experts in fire protection system installation with certified technicians and comprehensive solutions.',
          skills: ['Fire Alarms', 'Sprinkler Systems', 'Fire Extinguishers', 'Emergency Lighting', 'Smoke Detection', 'Fire Pumps']
        },
        services: {
          title: 'Our Services',
          subtitle: 'Comprehensive fire protection solutions for your safety',
          items: [
            {
              title: 'Fire Alarm Systems',
              description: 'Advanced detection and alarm systems for early fire warning',
              features: ['24/7 Monitoring', 'Smart Detection', 'Voice Evacuation', 'Integration Ready'],
              icon: 'i-heroicons-bell-alert'
            },
            {
              title: 'Sprinkler Systems',
              description: 'Automatic fire suppression systems for maximum protection',
              features: ['Wet & Dry Systems', 'Pre-action Systems', 'Deluge Systems', 'NFPA Compliant'],
              icon: 'i-heroicons-shield-check'
            },
            {
              title: 'Fire Extinguishers',
              description: 'Supply and maintenance of portable fire extinguishers',
              features: ['ABC Powder', 'CO2 Systems', 'Foam Type', 'Regular Inspection'],
              icon: 'i-heroicons-fire'
            }
          ]
        },
        projects: {
          title: 'Recent Projects',
          items: [
            {
              title: 'Corporate Tower Installation',
              description: 'Complete fire protection system for 30-floor office building',
              tech: ['Addressable System', 'Voice Alarm', 'Sprinklers'],
              image: '/projects/tower.jpg'
            },
            {
              title: 'Shopping Mall Retrofit',
              description: 'Modernization of fire detection system for large retail complex',
              tech: ['Wireless Detection', 'Central Monitoring', 'Emergency Lighting'],
              image: '/projects/mall.jpg'
            }
          ]
        },
        experience: {
          title: 'Experience',
          items: [
            {
              title: 'Senior Fire Protection Engineer',
              company: 'FireSparx',
              period: '2020 - Present',
              description: 'Leading installation teams and designing fire protection systems'
            }
          ]
        },
        contact: {
          title: 'Contact Us',
          description: 'Get a free consultation for your fire protection needs',
          email: 'info@firesparx.com',
          phone: '+1 (555) 123-4567'
        }
      },
      en: {
        hero: {
          greeting: 'Fire Protection',
          name: 'Systems',
          subtitle: 'Professional installation of fire detection and suppression systems',
          description: 'We protect lives and properties with state-of-the-art fire protection systems. Certified with over 10 years of experience.',
          viewProjects: 'View Projects',
          contact: 'Get Free Quote',
          scrollDown: 'Learn More'
        },
        about: {
          title: 'About Us',
          description: 'Leading experts in fire protection system installation with certified technicians and comprehensive solutions.',
          skills: ['Fire Alarms', 'Sprinkler Systems', 'Fire Extinguishers', 'Emergency Lighting', 'Smoke Detection', 'Fire Pumps']
        },
        services: {
          title: 'Our Services',
          subtitle: 'Comprehensive fire protection solutions for your safety',
          items: [
            {
              title: 'Fire Alarm Systems',
              description: 'Advanced detection and alarm systems for early fire warning',
              features: ['24/7 Monitoring', 'Smart Detection', 'Voice Evacuation', 'Integration Ready'],
              icon: 'i-heroicons-bell-alert'
            },
            {
              title: 'Sprinkler Systems',
              description: 'Automatic fire suppression systems for maximum protection',
              features: ['Wet & Dry Systems', 'Pre-action Systems', 'Deluge Systems', 'NFPA Compliant'],
              icon: 'i-heroicons-shield-check'
            },
            {
              title: 'Fire Extinguishers',
              description: 'Supply and maintenance of portable fire extinguishers',
              features: ['ABC Powder', 'CO2 Systems', 'Foam Type', 'Regular Inspection'],
              icon: 'i-heroicons-fire'
            }
          ]
        },
        projects: {
          title: 'Recent Projects',
          items: [
            {
              title: 'Corporate Tower Installation',
              description: 'Complete fire protection system for 30-floor office building',
              tech: ['Addressable System', 'Voice Alarm', 'Sprinklers'],
              image: '/projects/tower.jpg'
            },
            {
              title: 'Shopping Mall Retrofit',
              description: 'Modernization of fire detection system for large retail complex',
              tech: ['Wireless Detection', 'Central Monitoring', 'Emergency Lighting'],
              image: '/projects/mall.jpg'
            }
          ]
        },
        experience: {
          title: 'Experience',
          items: [
            {
              title: 'Senior Fire Protection Engineer',
              company: 'FireSparx',
              period: '2020 - Present',
              description: 'Leading installation teams and designing fire protection systems'
            }
          ]
        },
        contact: {
          title: 'Contact Us',
          description: 'Get a free consultation for your fire protection needs',
          email: 'info@firesparx.com',
          phone: '+1 (555) 123-4567'
        }
      }
    }
  },
  {
    id: 'firesparx-esm',
    name: 'firesparx-esm',
    displayName: 'FireSparx ESM',
    theme: {
      primary: 'blue',
      accent: 'cyan'
    },
    content: {
      // ... contenido de ESM ...
      es: {
        hero: {
          greeting: 'Preventive',
          name: 'Maintenance',
          subtitle: 'Keep your fire protection systems operating at peak performance',
          description: 'Expert maintenance services ensuring your fire safety systems are always ready. Compliance guaranteed with scheduled inspections.',
          viewProjects: 'View Services',
          contact: 'Schedule Inspection',
          scrollDown: 'Explore Services'
        },
        about: {
          title: 'About ESM',
          description: 'Specialized in preventive maintenance of fire protection systems, ensuring compliance and operational readiness.',
          skills: ['System Testing', 'Compliance Audits', 'Preventive Maintenance', 'Emergency Service', '24/7 Support', 'Documentation']
        },
        services: {
          title: 'Maintenance Services',
          subtitle: 'Keep your systems compliant and operational',
          items: [
            {
              title: 'Monthly Inspections',
              description: 'Regular system checks and testing to ensure proper operation',
              features: ['Visual Inspection', 'Alarm Testing', 'Battery Check', 'Report Generation'],
              icon: 'i-heroicons-clipboard-document-check'
            },
            {
              title: 'Annual Certification',
              description: 'Complete system certification for regulatory compliance',
              features: ['Full System Test', 'Compliance Report', 'Official Certification', 'Deficiency Report'],
              icon: 'i-heroicons-document-check'
            },
            {
              title: 'Emergency Response',
              description: '24/7 emergency service for system failures',
              features: ['Rapid Response', 'Temporary Solutions', 'Priority Repair', 'System Restoration'],
              icon: 'i-heroicons-exclamation-triangle'
            }
          ]
        },
        projects: {
          title: 'Service Portfolio',
          items: [
            {
              title: 'Hospital Network Contract',
              description: 'Maintaining fire systems across 5 hospital facilities',
              tech: ['Monthly Service', 'Critical Systems', 'Compliance Management'],
              image: '/projects/hospital.jpg'
            },
            {
              title: 'Industrial Park Maintenance',
              description: 'Preventive maintenance for 20+ industrial facilities',
              tech: ['Scheduled Service', 'Multi-site Management', 'Reporting System'],
              image: '/projects/industrial.jpg'
            }
          ]
        },
        experience: {
          title: 'Our Track Record',
          items: [
            {
              title: 'Service Excellence',
              company: 'FireSparx ESM',
              period: '2015 - Present',
              description: 'Maintaining over 500 fire protection systems with 99.9% uptime'
            }
          ]
        },
        contact: {
          title: 'Schedule Service',
          description: 'Keep your fire protection systems in perfect condition',
          email: 'service@firesparx-esm.com',
          phone: '+1 (555) 234-5678'
        }
      },
      en: {
        hero: {
          greeting: 'Preventive',
          name: 'Maintenance',
          subtitle: 'Keep your fire protection systems operating at peak performance',
          description: 'Expert maintenance services ensuring your fire safety systems are always ready. Compliance guaranteed with scheduled inspections.',
          viewProjects: 'View Services',
          contact: 'Schedule Inspection',
          scrollDown: 'Explore Services'
        },
        about: {
          title: 'About ESM',
          description: 'Specialized in preventive maintenance of fire protection systems, ensuring compliance and operational readiness.',
          skills: ['System Testing', 'Compliance Audits', 'Preventive Maintenance', 'Emergency Service', '24/7 Support', 'Documentation']
        },
        services: {
          title: 'Maintenance Services',
          subtitle: 'Keep your systems compliant and operational',
          items: [
            {
              title: 'Monthly Inspections',
              description: 'Regular system checks and testing to ensure proper operation',
              features: ['Visual Inspection', 'Alarm Testing', 'Battery Check', 'Report Generation'],
              icon: 'i-heroicons-clipboard-document-check'
            },
            {
              title: 'Annual Certification',
              description: 'Complete system certification for regulatory compliance',
              features: ['Full System Test', 'Compliance Report', 'Official Certification', 'Deficiency Report'],
              icon: 'i-heroicons-document-check'
            },
            {
              title: 'Emergency Response',
              description: '24/7 emergency service for system failures',
              features: ['Rapid Response', 'Temporary Solutions', 'Priority Repair', 'System Restoration'],
              icon: 'i-heroicons-exclamation-triangle'
            }
          ]
        },
        projects: {
          title: 'Service Portfolio',
          items: [
            {
              title: 'Hospital Network Contract',
              description: 'Maintaining fire systems across 5 hospital facilities',
              tech: ['Monthly Service', 'Critical Systems', 'Compliance Management'],
              image: '/projects/hospital.jpg'
            },
            {
              title: 'Industrial Park Maintenance',
              description: 'Preventive maintenance for 20+ industrial facilities',
              tech: ['Scheduled Service', 'Multi-site Management', 'Reporting System'],
              image: '/projects/industrial.jpg'
            }
          ]
        },
        experience: {
          title: 'Our Track Record',
          items: [
            {
              title: 'Service Excellence',
              company: 'FireSparx ESM',
              period: '2015 - Present',
              description: 'Maintaining over 500 fire protection systems with 99.9% uptime'
            }
          ]
        },
        contact: {
          title: 'Schedule Service',
          description: 'Keep your fire protection systems in perfect condition',
          email: 'service@firesparx-esm.com',
          phone: '+1 (555) 234-5678'
        }
      }
    }
  },
  {
    id: 'firesparx-systems',
    name: 'firesparx-systems',
    displayName: 'FireSparx Systems',
    theme: {
      primary: 'purple',
      accent: 'pink'
    },
    content: {
      // ... contenido de Systems ...
      es: {
        hero: {
          greeting: 'Smart Sensor',
          name: 'Technology',
          subtitle: 'Advanced IoT sensors for real-time fire detection and monitoring',
          description: 'Next-generation wireless sensors with AI-powered detection algorithms. Early warning systems that save lives and minimize damage.',
          viewProjects: 'View Products',
          contact: 'Request Demo',
          scrollDown: 'Discover Technology'
        },
        about: {
          title: 'About Systems',
          description: 'Pioneering smart fire detection technology with IoT sensors and cloud-based monitoring platforms.',
          skills: ['IoT Sensors', 'AI Detection', 'Cloud Platform', 'Mobile Apps', 'Data Analytics', 'Predictive Maintenance']
        },
        services: {
          title: 'Smart Solutions',
          subtitle: 'Revolutionary fire detection technology',
          items: [
            {
              title: 'Wireless Sensor Network',
              description: 'Battery-powered sensors with 10-year life and mesh networking',
              features: ['No Wiring Required', 'Self-Healing Network', 'Real-time Alerts', 'Low Maintenance'],
              icon: 'i-heroicons-wifi'
            },
            {
              title: 'AI Detection System',
              description: 'Machine learning algorithms for accurate fire detection',
              features: ['False Alarm Reduction', 'Pattern Recognition', 'Predictive Analytics', 'Smart Notifications'],
              icon: 'i-heroicons-cpu-chip'
            },
            {
              title: 'Cloud Monitoring Platform',
              description: 'Web and mobile dashboard for system management',
              features: ['Real-time Dashboard', 'Historical Data', 'Alert Management', 'Multi-site Support'],
              icon: 'i-heroicons-cloud'
            }
          ]
        },
        projects: {
          title: 'Deployments',
          items: [
            {
              title: 'Smart City Initiative',
              description: 'City-wide sensor deployment for public building protection',
              tech: ['5000+ Sensors', 'LoRaWAN Network', 'Central Command Center'],
              image: '/projects/smartcity.jpg'
            },
            {
              title: 'Data Center Protection',
              description: 'High-sensitivity detection for critical infrastructure',
              tech: ['VESDA Integration', 'AI Analytics', 'Instant Response'],
              image: '/projects/datacenter.jpg'
            }
          ]
        },
        experience: {
          title: 'Innovation',
          items: [
            {
              title: 'Technology Leadership',
              company: 'FireSparx Systems',
              period: '2018 - Present',
              description: 'Developing cutting-edge fire detection technology with 15 patents filed'
            }
          ]
        },
        contact: {
          title: 'Get Started',
          description: 'Experience the future of fire detection technology',
          email: 'tech@firesparx-systems.com',
          phone: '+1 (555) 345-6789'
        }
      },
      en: {
        hero: {
          greeting: 'Smart Sensor',
          name: 'Technology',
          subtitle: 'Advanced IoT sensors for real-time fire detection and monitoring',
          description: 'Next-generation wireless sensors with AI-powered detection algorithms. Early warning systems that save lives and minimize damage.',
          viewProjects: 'View Products',
          contact: 'Request Demo',
          scrollDown: 'Discover Technology'
        },
        about: {
          title: 'About Systems',
          description: 'Pioneering smart fire detection technology with IoT sensors and cloud-based monitoring platforms.',
          skills: ['IoT Sensors', 'AI Detection', 'Cloud Platform', 'Mobile Apps', 'Data Analytics', 'Predictive Maintenance']
        },
        services: {
          title: 'Smart Solutions',
          subtitle: 'Revolutionary fire detection technology',
          items: [
            {
              title: 'Wireless Sensor Network',
              description: 'Battery-powered sensors with 10-year life and mesh networking',
              features: ['No Wiring Required', 'Self-Healing Network', 'Real-time Alerts', 'Low Maintenance'],
              icon: 'i-heroicons-wifi'
            },
            {
              title: 'AI Detection System',
              description: 'Machine learning algorithms for accurate fire detection',
              features: ['False Alarm Reduction', 'Pattern Recognition', 'Predictive Analytics', 'Smart Notifications'],
              icon: 'i-heroicons-cpu-chip'
            },
            {
              title: 'Cloud Monitoring Platform',
              description: 'Web and mobile dashboard for system management',
              features: ['Real-time Dashboard', 'Historical Data', 'Alert Management', 'Multi-site Support'],
              icon: 'i-heroicons-cloud'
            }
          ]
        },
        projects: {
          title: 'Deployments',
          items: [
            {
              title: 'Smart City Initiative',
              description: 'City-wide sensor deployment for public building protection',
              tech: ['5000+ Sensors', 'LoRaWAN Network', 'Central Command Center'],
              image: '/projects/smartcity.jpg'
            },
            {
              title: 'Data Center Protection',
              description: 'High-sensitivity detection for critical infrastructure',
              tech: ['VESDA Integration', 'AI Analytics', 'Instant Response'],
              image: '/projects/datacenter.jpg'
            }
          ]
        },
        experience: {
          title: 'Innovation',
          items: [
            {
              title: 'Technology Leadership',
              company: 'FireSparx Systems',
              period: '2018 - Present',
              description: 'Developing cutting-edge fire detection technology with 15 patents filed'
            }
          ]
        },
        contact: {
          title: 'Get Started',
          description: 'Experience the future of fire detection technology',
          email: 'tech@firesparx-systems.com',
          phone: '+1 (555) 345-6789'
        }
      }
    }
  }
]

const ORG_KEY = 'currentOrg'
const LANG_KEY = 'currentLang'

export const useOrganization = () => {
  const currentOrg = useState<string>(ORG_KEY, () => 'firesparx')
  const currentLang = useState<string>(LANG_KEY, () => 'en')

  if (process.client) {
    if (!localStorage.getItem(ORG_KEY)) {
      localStorage.setItem(ORG_KEY, currentOrg.value)
    } else if (currentOrg.value !== localStorage.getItem(ORG_KEY)) {
      currentOrg.value = localStorage.getItem(ORG_KEY) as string
    }
    if (!localStorage.getItem(LANG_KEY)) {
      localStorage.setItem(LANG_KEY, currentLang.value)
    } else if (currentLang.value !== localStorage.getItem(LANG_KEY)) {
      currentLang.value = localStorage.getItem(LANG_KEY) as string
    }
  }

  if (process.client) {
    watch(currentOrg, v => localStorage.setItem(ORG_KEY, v))
    watch(currentLang, v => localStorage.setItem(LANG_KEY, v))
  }

  const getCurrentOrg = computed(() =>
    organizations.find(o => o.id === currentOrg.value) ?? organizations[0]
  )

  const getCurrentContent = computed(() => {
    const org = getCurrentOrg.value
    return org.content[currentLang.value as keyof typeof org.content] ?? org.content.en
  })

  const setOrganization = (orgId: string) => { currentOrg.value = orgId }
  const setLanguage = (lang: string) => { currentLang.value = lang }

  const initFromStorage = () => {}

  return {
    organizations,
    currentOrg,
    currentLang,
    getCurrentOrg,
    getCurrentContent,
    setOrganization,
    setLanguage,
    initFromStorage,
  }
}
