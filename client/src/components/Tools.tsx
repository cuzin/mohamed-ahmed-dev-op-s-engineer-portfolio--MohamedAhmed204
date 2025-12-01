import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Code2,
  Database,
  Palette,
  Zap,
  Package,
  Server,
  Settings,
} from "lucide-react";

export function Tools() {
  const toolCategories = [
    {
      name: "Frontend Framework",
      icon: <Code2 className="w-6 h-6 text-blue-600" />,
      color: "bg-blue-50",
      tools: [
        { name: "React", version: "19.2.0", description: "UI library" },
        { name: "TypeScript", version: "5.6.3", description: "Type safety" },
        { name: "Wouter", version: "3.3.5", description: "Routing" },
        { name: "React Query", version: "5.60.5", description: "Data fetching" },
      ],
    },
    {
      name: "UI & Styling",
      icon: <Palette className="w-6 h-6 text-purple-600" />,
      color: "bg-purple-50",
      tools: [
        { name: "Tailwind CSS", version: "4.1.14", description: "Utility CSS" },
        { name: "Radix UI", version: "Latest", description: "Component library" },
        { name: "Framer Motion", version: "12.23.24", description: "Animations" },
        { name: "Lucide React", version: "0.545.0", description: "Icons" },
      ],
    },
    {
      name: "Backend & API",
      icon: <Server className="w-6 h-6 text-emerald-600" />,
      color: "bg-emerald-50",
      tools: [
        { name: "Express.js", version: "4.21.2", description: "Web framework" },
        { name: "Node.js", version: "Latest", description: "Runtime" },
        { name: "Zod", version: "3.25.76", description: "Validation" },
        { name: "TypeScript", version: "5.6.3", description: "Backend types" },
      ],
    },
    {
      name: "Database",
      icon: <Database className="w-6 h-6 text-amber-600" />,
      color: "bg-amber-50",
      tools: [
        { name: "PostgreSQL", version: "Latest", description: "Database" },
        { name: "Drizzle ORM", version: "0.39.1", description: "ORM layer" },
        { name: "Drizzle Kit", version: "0.31.4", description: "Migrations" },
        { name: "Postgres.js", version: "Latest", description: "Driver" },
      ],
    },
    {
      name: "Development Tools",
      icon: <Settings className="w-6 h-6 text-slate-600" />,
      color: "bg-slate-50",
      tools: [
        { name: "Vite", version: "7.1.9", description: "Build tool" },
        { name: "tsx", version: "4.20.5", description: "TypeScript executor" },
        { name: "ESBuild", version: "0.25.0", description: "Bundler" },
        { name: "PostCSS", version: "8.5.6", description: "CSS processing" },
      ],
    },
    {
      name: "Utilities",
      icon: <Zap className="w-6 h-6 text-orange-600" />,
      color: "bg-orange-50",
      tools: [
        { name: "React Hook Form", version: "7.66.0", description: "Forms" },
        { name: "Date-fns", version: "3.6.0", description: "Date utilities" },
        { name: "Sonner", version: "2.0.7", description: "Notifications" },
        { name: "CLSX", version: "2.1.1", description: "Class utilities" },
      ],
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <Card className="border-none bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <CardContent className="p-8">
          <div className="flex items-center gap-3 mb-3">
            <Package className="w-8 h-8 text-slate-300" />
            <h2 className="text-3xl font-display font-bold">Tech Stack & Tools</h2>
          </div>
          <p className="text-slate-300 text-lg">
            Modern, production-ready technologies and tools used to build this portfolio application.
          </p>
        </CardContent>
      </Card>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {toolCategories.map((category, idx) => (
          <Card key={idx} className="border-slate-200 shadow-sm hover:shadow-md transition-all">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg ${category.color}`}>
                  {category.icon}
                </div>
                <CardTitle className="text-lg text-slate-800">
                  {category.name}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {category.tools.map((tool, i) => (
                <div key={i} className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-slate-800" data-testid={`tool-name-${category.name}-${i}`}>
                      {tool.name}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{tool.description}</p>
                  </div>
                  <Badge variant="outline" className="text-xs whitespace-nowrap">
                    {tool.version}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Architecture Overview */}
      <Card className="border-slate-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg text-slate-800">Architecture Overview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
              <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                <Code2 className="w-5 h-5 text-blue-600" />
                Frontend Layer
              </h3>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• React with TypeScript</li>
                <li>• Vite dev server & bundler</li>
                <li>• Tailwind CSS styling</li>
                <li>• Radix UI components</li>
              </ul>
            </div>
            <div className="p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg border border-emerald-200">
              <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                <Server className="w-5 h-5 text-emerald-600" />
                Backend Layer
              </h3>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Express.js REST API</li>
                <li>• Zod for validation</li>
                <li>• Drizzle ORM</li>
                <li>• TypeScript runtime (tsx)</li>
              </ul>
            </div>
            <div className="p-4 bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg border border-amber-200">
              <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                <Database className="w-5 h-5 text-amber-600" />
                Data Layer
              </h3>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• PostgreSQL database</li>
                <li>• Type-safe queries</li>
                <li>• Automated migrations</li>
                <li>• Connection pooling</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Development Standards */}
      <Card className="border-slate-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg text-slate-800">Development Standards</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-sm text-slate-800 mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-orange-600" />
                Code Quality
              </h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>✓ Full TypeScript type coverage</li>
                <li>✓ Clean code principles</li>
                <li>✓ Component-based architecture</li>
                <li>✓ Consistent naming conventions</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-800 mb-3 flex items-center gap-2">
                <Settings className="w-4 h-4 text-slate-600" />
                Best Practices
              </h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>✓ Data testid attributes on all interactive elements</li>
                <li>✓ Responsive design patterns</li>
                <li>✓ Accessibility considerations</li>
                <li>✓ Error handling & validation</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
