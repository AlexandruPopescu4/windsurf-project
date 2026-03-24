"use client"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Sidebar } from '@/components/layout/sidebar'
import { Header } from '@/components/layout/header'
import { 
  Search, 
  Filter, 
  Plus, 
  Clock,
  Target,
  TrendingUp,
  TrendingDown,
  Minus,
  MoreHorizontal,
  Calendar,
  Phone,
  Mail,
  ChevronRight
} from 'lucide-react'
import { mockPatients } from '@/mock-data/patients'

export default function PatientsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredPatients = mockPatients.filter(patient => 
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filterStatus === 'all' || patient.status === filterStatus)
  )

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving': return <TrendingUp className="h-4 w-4 text-emerald-500" />
      case 'worsening': return <TrendingDown className="h-4 w-4 text-red-500" />
      default: return <Minus className="h-4 w-4 text-amber-500" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      <div className="flex">
        <Sidebar />
        <div className="flex-1">
          <Header />
          
          <main className="p-8">
            {/* Page Header */}
            <div className="space-y-2 pb-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight">Patients</h1>
                  <p className="text-muted-foreground">Manage and monitor your patients' progress</p>
                </div>
                <Button className="inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Patient
                </Button>
              </div>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col lg:flex-row gap-4 mb-8">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search patients by name, email, or condition..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-12 h-12 rounded-xl hover:border-border/80 transition-all duration-200"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant={filterStatus === 'all' ? 'default' : 'outline'}
                  onClick={() => setFilterStatus('all')}
                  className="h-12 px-6 rounded-xl"
                >
                  All ({mockPatients.length})
                </Button>
                <Button
                  variant={filterStatus === 'active' ? 'default' : 'outline'}
                  onClick={() => setFilterStatus('active')}
                  className="h-12 px-6 rounded-xl"
                >
                  Active ({mockPatients.filter(p => p.status === 'active').length})
                </Button>
                <Button
                  variant={filterStatus === 'inactive' ? 'default' : 'outline'}
                  onClick={() => setFilterStatus('inactive')}
                  className="h-12 px-6 rounded-xl"
                >
                  Inactive ({mockPatients.filter(p => p.status === 'inactive').length})
                </Button>
                <Button
                  variant={filterStatus === 'completed' ? 'default' : 'outline'}
                  onClick={() => setFilterStatus('completed')}
                  className="h-12 px-6 rounded-xl"
                >
                  Completed ({mockPatients.filter(p => p.status === 'completed').length})
                </Button>
              </div>
            </div>

            {/* Patient Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPatients.map((patient) => (
                <Card key={patient.id} className="rounded-2xl border border-border/50 bg-card shadow-sm hover:shadow-md transition-all duration-200 group cursor-pointer hover:shadow-xl transition-all duration-300">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-12 w-12 rounded-xl border-2 border-border/50">
                          <AvatarImage src={patient.avatar} alt={patient.name} />
                          <AvatarFallback className="rounded-xl">
                            {patient.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="font-semibold text-lg">{patient.name}</h3>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 ${
                              patient.status === 'active' ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200' :
                              patient.status === 'inactive' ? 'bg-muted text-muted-foreground hover:bg-muted/80' :
                              'bg-amber-100 text-amber-800 hover:bg-amber-200'
                            }`}>
                              {patient.status}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {new Date(patient.dateOfBirth).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="h-8 w-8 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Condition */}
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Condition</p>
                      <p className="text-sm">{patient.condition}</p>
                    </div>

                    {/* Adherence */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm font-medium text-muted-foreground">Adherence</p>
                        <div className="flex items-center space-x-1">
                          {getTrendIcon(patient.painTrend)}
                          <span className="text-sm font-medium">{patient.adherenceRate}%</span>
                        </div>
                      </div>
                      <Progress value={patient.adherenceRate} className="h-2" />
                    </div>

                    {/* Pain Level */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm font-medium text-muted-foreground">Current Pain</p>
                        <span className="text-sm font-medium">{patient.painLevel}/10</span>
                      </div>
                      <div className="flex space-x-1">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((level) => (
                          <div
                            key={level}
                            className={`h-2 flex-1 rounded-full ${
                              level <= patient.painLevel
                                ? level <= 3
                                  ? 'bg-emerald-500'
                                  : level <= 6
                                  ? 'bg-amber-500'
                                  : 'bg-red-500'
                                : 'bg-muted'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Last Active */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>Last active</span>
                      </div>
                      <span>{new Date(patient.lastActive).toLocaleDateString()}</span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" size="sm" className="flex-1 h-10 rounded-xl">
                        <Calendar className="h-4 w-4 mr-2" />
                        Schedule
                      </Button>
                      <Button size="sm" className="flex-1 h-10 rounded-xl">
                        <ChevronRight className="h-4 w-4 mr-2" />
                        View
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Empty State */}
            {filteredPatients.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
                <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
                  <Search className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No patients found</h3>
                <p className="text-muted-foreground mb-6">
                  {searchTerm 
                    ? `No patients match "${searchTerm}". Try adjusting your search.`
                    : `No patients with status "${filterStatus}".`
                  }
                </p>
                <Button variant="outline" onClick={() => {
                  setSearchTerm('')
                  setFilterStatus('all')
                }}>
                  Clear filters
                </Button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
