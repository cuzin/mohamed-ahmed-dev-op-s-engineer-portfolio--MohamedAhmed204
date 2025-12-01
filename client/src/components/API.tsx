import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code2, Database, GitBranch } from "lucide-react";

export function API() {
  const endpoints = [
    {
      method: "GET",
      path: "/api/projects",
      description: "Fetch all projects",
      response: "Array of Project objects",
      color: "bg-blue-50",
    },
    {
      method: "GET",
      path: "/api/projects/:id",
      description: "Fetch a specific project by ID",
      response: "Single Project object",
      color: "bg-blue-50",
    },
    {
      method: "POST",
      path: "/api/projects",
      description: "Create a new project",
      body: "{ title, category, description, tech[], highlights[], color, repositoryUrl?, liveUrl? }",
      response: "Created Project object with ID",
      color: "bg-green-50",
    },
    {
      method: "PUT",
      path: "/api/projects/:id",
      description: "Update an existing project",
      body: "Partial Project object",
      response: "Updated Project object",
      color: "bg-amber-50",
    },
    {
      method: "DELETE",
      path: "/api/projects/:id",
      description: "Delete a project",
      response: "{ success: true }",
      color: "bg-red-50",
    },
    {
      method: "GET",
      path: "/api/certificates",
      description: "Fetch all certificates",
      response: "Array of Certificate objects",
      color: "bg-blue-50",
    },
    {
      method: "GET",
      path: "/api/certificates/:id",
      description: "Fetch a specific certificate by ID",
      response: "Single Certificate object",
      color: "bg-blue-50",
    },
    {
      method: "POST",
      path: "/api/certificates",
      description: "Create a new certificate",
      body: "{ name, issuer, credentialUrl?, issuedDate? }",
      response: "Created Certificate object with ID",
      color: "bg-green-50",
    },
    {
      method: "PUT",
      path: "/api/certificates/:id",
      description: "Update an existing certificate",
      body: "Partial Certificate object",
      response: "Updated Certificate object",
      color: "bg-amber-50",
    },
    {
      method: "DELETE",
      path: "/api/certificates/:id",
      description: "Delete a certificate",
      response: "{ success: true }",
      color: "bg-red-50",
    },
  ];

  const getMethodBadge = (method: string) => {
    const colors: Record<string, string> = {
      GET: "bg-blue-100 text-blue-800",
      POST: "bg-green-100 text-green-800",
      PUT: "bg-amber-100 text-amber-800",
      DELETE: "bg-red-100 text-red-800",
    };
    return colors[method] || "bg-slate-100 text-slate-800";
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <Card className="border-none bg-gradient-to-br from-indigo-900 to-indigo-800 text-white">
        <CardContent className="p-8">
          <div className="flex items-center gap-3 mb-3">
            <Code2 className="w-8 h-8 text-indigo-300" />
            <h2 className="text-3xl font-display font-bold">REST API Documentation</h2>
          </div>
          <p className="text-indigo-200 text-lg">
            Complete API reference for managing projects and certificates. Built with Express.js and PostgreSQL.
          </p>
        </CardContent>
      </Card>

      {/* Base URL */}
      <Card className="border-slate-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg text-slate-800">Base URL</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-slate-900 text-slate-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
            <code data-testid="code-base-url">http://localhost:5000/api</code>
          </div>
        </CardContent>
      </Card>

      {/* Endpoints */}
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <GitBranch className="w-6 h-6 text-indigo-600" />
          Endpoints
        </h3>
        <div className="space-y-4">
          {endpoints.map((endpoint, idx) => (
            <Card key={idx} className="border-slate-200 shadow-sm hover:shadow-md transition-all">
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-center gap-3 flex-1">
                    <Badge className={`${getMethodBadge(endpoint.method)} font-bold`}>
                      {endpoint.method}
                    </Badge>
                    <code className="text-sm font-mono text-slate-700 break-all" data-testid={`endpoint-${idx}`}>
                      {endpoint.path}
                    </code>
                  </div>
                </div>
                <p className="text-slate-600 text-sm mb-3">{endpoint.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  {endpoint.body && (
                    <div className="bg-slate-50 p-3 rounded border border-slate-200">
                      <p className="font-semibold text-slate-800 text-xs uppercase mb-2">Request Body</p>
                      <code className="text-xs text-slate-700 break-words" data-testid={`request-${idx}`}>
                        {endpoint.body}
                      </code>
                    </div>
                  )}
                  <div className="bg-slate-50 p-3 rounded border border-slate-200">
                    <p className="font-semibold text-slate-800 text-xs uppercase mb-2">Response</p>
                    <code className="text-xs text-slate-700 break-words" data-testid={`response-${idx}`}>
                      {endpoint.response}
                    </code>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Data Models */}
      <Card className="border-slate-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg text-slate-800 flex items-center gap-2">
            <Database className="w-5 h-5 text-amber-600" />
            Data Models
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Project Model */}
          <div className="border-b border-slate-200 pb-6 last:border-0 last:pb-0">
            <h4 className="font-bold text-slate-800 mb-3">Project</h4>
            <div className="bg-slate-50 p-4 rounded border border-slate-200 overflow-x-auto">
              <code className="text-xs text-slate-700 font-mono" data-testid="model-project">
                {`{
  id: string (UUID),
  title: string,
  category: string,
  description: string,
  tech: string[],
  highlights: string[],
  color: string,
  repositoryUrl?: string,
  liveUrl?: string
}`}
              </code>
            </div>
          </div>

          {/* Certificate Model */}
          <div>
            <h4 className="font-bold text-slate-800 mb-3">Certificate</h4>
            <div className="bg-slate-50 p-4 rounded border border-slate-200 overflow-x-auto">
              <code className="text-xs text-slate-700 font-mono" data-testid="model-certificate">
                {`{
  id: string (UUID),
  name: string,
  issuer: string,
  credentialUrl?: string,
  issuedDate?: timestamp
}`}
              </code>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Error Handling */}
      <Card className="border-slate-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg text-slate-800">Error Handling</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-red-200 bg-red-50 p-4 rounded">
              <p className="font-semibold text-red-900 text-sm mb-2">400 Bad Request</p>
              <p className="text-xs text-red-800">Invalid request data or validation failed</p>
            </div>
            <div className="border border-red-200 bg-red-50 p-4 rounded">
              <p className="font-semibold text-red-900 text-sm mb-2">404 Not Found</p>
              <p className="text-xs text-red-800">Resource not found by ID</p>
            </div>
            <div className="border border-red-200 bg-red-50 p-4 rounded">
              <p className="font-semibold text-red-900 text-sm mb-2">500 Server Error</p>
              <p className="text-xs text-red-800">Internal server error occurred</p>
            </div>
            <div className="border border-emerald-200 bg-emerald-50 p-4 rounded">
              <p className="font-semibold text-emerald-900 text-sm mb-2">200 OK / 201 Created</p>
              <p className="text-xs text-emerald-800">Request successful with response body</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Technology Stack */}
      <Card className="border-slate-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg text-slate-800">Technology Stack</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p className="font-semibold text-slate-800 text-sm mb-2">Framework</p>
              <ul className="space-y-1 text-sm text-slate-600">
                <li>• Express.js 4.21.2</li>
                <li>• Node.js</li>
                <li>• TypeScript 5.6.3</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-slate-800 text-sm mb-2">Database</p>
              <ul className="space-y-1 text-sm text-slate-600">
                <li>• PostgreSQL</li>
                <li>• Drizzle ORM 0.39.1</li>
                <li>• Postgres.js driver</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-slate-800 text-sm mb-2">Validation</p>
              <ul className="space-y-1 text-sm text-slate-600">
                <li>• Zod 3.25.76</li>
                <li>• Drizzle-Zod 0.7.0</li>
                <li>• Type-safe schemas</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
