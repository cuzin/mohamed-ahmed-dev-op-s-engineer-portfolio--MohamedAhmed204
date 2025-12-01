
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, CreditCard, Server, Database, Code, Smartphone } from "lucide-react";
import attendanceImg from "@assets/generated_images/attendance_security_system_dashboard.png";
import ecommerceImg from "@assets/generated_images/hunter_gatherer_e-commerce_platform.png";
import swapitoutImg from "@assets/generated_images/swapitout_mobile_cloud_platform.png";
import atlasgoImg from "@assets/generated_images/atlasgo_field_data_tracker.png";

export function Projects() {
  const projects = [
    {
      title: "Secure Attendance Registration System",
      category: "Security & Compliance",
      icon: <Shield className="w-6 h-6 text-emerald-600" />,
      tech: ["Node.js", "SQL Server", "RBAC", "Encryption"],
      description: "Enterprise-grade system implementing Role-Based Access Control (RBAC) with encrypted audit logs, demonstrating POPIA-compliant data handling practices.",
      highlights: [
        "End-to-end encryption for sensitive data",
        "Granular access control system",
        "Comprehensive audit trail",
        "POPIA compliance architecture"
      ],
      color: "emerald",
      image: attendanceImg
    },
    {
      title: "Hunter Gatherer E-commerce Platform",
      category: "Payment Integration",
      icon: <CreditCard className="w-6 h-6 text-blue-600" />,
      tech: ["React", "TypeScript", "Payment Gateway API", "State Management"],
      description: "Full-stack e-commerce application with integrated payment processing, transaction state management, and error handling for third-party services.",
      highlights: [
        "Secure payment gateway integration",
        "Complex transaction flow management",
        "Robust error handling & retry logic",
        "Real-time order tracking"
      ],
      color: "blue",
      image: ecommerceImg
    },
    {
      title: "SWAPITOUT Mobile & Cloud Platform",
      category: "Cloud Scalability",
      icon: <Server className="w-6 h-6 text-purple-600" />,
      tech: ["AWS/GCP", "Flutter", "Firebase Auth", "CI/CD"],
      description: "Scalable cloud-based platform with mobile authentication flows and infrastructure designed for high availability and performance.",
      highlights: [
        "Multi-cloud deployment strategy",
        "Secure mobile authentication",
        "Auto-scaling infrastructure",
        "Production-ready CI/CD pipeline"
      ],
      color: "purple",
      image: swapitoutImg
    },
    {
      title: "AtlasGo Field Data Tracker",
      category: "Real-time Systems",
      icon: <Database className="w-6 h-6 text-teal-600" />,
      tech: ["React", "Firebase", "Geolocation API", "Real-time DB"],
      description: "Real-time collaborative field data collection system with GPS tracking, live updates, and CSV export functionality.",
      highlights: [
        "Real-time data synchronization",
        "GPS coordinate tracking",
        "Multi-user collaboration",
        "Data export capabilities"
      ],
      color: "teal",
      image: atlasgoImg
    }
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string, border: string, text: string }> = {
      emerald: { bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700" },
      blue: { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700" },
      purple: { bg: "bg-purple-50", border: "border-purple-200", text: "text-purple-700" },
      teal: { bg: "bg-teal-50", border: "border-teal-200", text: "text-teal-700" }
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <Card className="border-none bg-gradient-to-br from-indigo-900 to-indigo-800 text-white">
        <CardContent className="p-8">
          <div className="flex items-center gap-3 mb-3">
            <Code className="w-8 h-8 text-indigo-300" />
            <h2 className="text-3xl font-display font-bold">Featured Projects</h2>
          </div>
          <p className="text-indigo-200 text-lg">
            Demonstrating expertise in secure systems, payment integration, and cloud-native architectures.
          </p>
        </CardContent>
      </Card>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project, index) => {
          const colors = getColorClasses(project.color);
          return (
            <Card key={index} className="border-slate-200 shadow-sm hover:shadow-lg transition-all group overflow-hidden">
              {/* Project Image */}
              <div className="w-full h-48 overflow-hidden bg-slate-100">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  data-testid={`img-project-${index}`}
                />
              </div>

              <CardHeader className="pb-4">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className={`p-3 rounded-xl ${colors.bg} ${colors.border} border`}>
                    {project.icon}
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {project.category}
                  </Badge>
                </div>
                <CardTitle className="text-xl text-slate-800 group-hover:text-indigo-700 transition-colors" data-testid={`title-project-${index}`}>
                  {project.title}
                </CardTitle>
                <CardDescription className="text-slate-600 leading-relaxed">
                  {project.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Tech Stack */}
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Technology Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <Badge key={i} variant="outline" className="text-xs bg-slate-50">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Key Highlights */}
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Key Highlights
                  </p>
                  <ul className="space-y-1.5">
                    {project.highlights.map((highlight, i) => (
                      <li key={i} className="text-sm text-slate-600 flex items-start">
                        <span className={`mr-2 mt-1 ${colors.text}`}>•</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Competency Summary */}
      <Card className="border-slate-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg text-slate-800">Technical Competency Alignment</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-200">
              <Shield className="w-5 h-5 text-emerald-600 mb-2" />
              <p className="font-bold text-slate-800 text-sm">Security & Compliance</p>
              <p className="text-xs text-slate-600 mt-1">POPIA-ready data handling, RBAC, encryption</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <CreditCard className="w-5 h-5 text-blue-600 mb-2" />
              <p className="font-bold text-slate-800 text-sm">API Integration</p>
              <p className="text-xs text-slate-600 mt-1">Payment gateways, third-party services</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <Server className="w-5 h-5 text-purple-600 mb-2" />
              <p className="font-bold text-slate-800 text-sm">Cloud Infrastructure</p>
              <p className="text-xs text-slate-600 mt-1">AWS/GCP deployment, scalable architecture</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
