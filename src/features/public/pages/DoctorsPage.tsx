import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Stethoscope, Clock, Star, MapPin } from "lucide-react";

// Mock data for doctors
const doctors = [

    {
        id: 7,
        name: "Dr. Sudheer Dwarak Naidu",
        specialty: "Hip & Spine Surgeon",
        department: "Orthopedics",
        experience: "D.Ortho, DNB",
        rating: 5.0,
        image: "/dr-sudheer.png",
        availability: "Available Today",
        location: "Block A, Floor 1"
    },
    {
        id: 8,
        name: "Prof. Dr. Bangari Swamy",
        specialty: "Chief Spine & Joint Replacement Surgeon",
        department: "Orthopedics",
        experience: "MS (Ortho) Gold Medalist, MCh",
        rating: 5.0,
        image: "/dr-bangari-swamy.jpg",
        availability: "Available Today",
        location: "Block A, Floor 1"
    },
    {
        id: 9,
        name: "Dr. Vishal Singh",
        specialty: "Orthopedist",
        department: "Orthopaedics Department",
        experience: "MBBS, DNB Ortho",
        rating: 5.0,
        image: "/dr-vishal-singh.jpg",
        availability: "Available Today",
        location: "Block A, Floor 1"
    },
    {
        id: 10,
        name: "Dr. Vaibhav Nagendra",
        specialty: "Orthopaedic Doctor",
        department: "Orthopaedics",
        experience: "MBBS, DNB (Orthopaedics)",
        rating: 5.0,
        image: "/dr-vaibhav-nagendra.jpg",
        availability: "Available Today",
        location: "Block A, Floor 1"
    },
    {
        id: 11,
        name: "Dr. Bangari Rajini Priyadarshini",
        specialty: "Women’s health & fertility specialist",
        department: "Gynaecology / IVF",
        experience: "M.S. (OBG), ART",
        rating: 5.0,
        image: "/dr-bangari-rajini.jpg",
        availability: "Available Today",
        location: "Block B, Floor 1"
    },
    {
        id: 12,
        name: "Dr. G Santosh Samrat",
        specialty: "Consultant Urologist",
        department: "Urology (Genito-urinary surgery)",
        experience: "M.Ch (Genito-Urinary Surgery), MS (General Surgery), MBBS",
        rating: 5.0,
        image: "/dr-santosh-samrat.jpg",
        availability: "Available Today",
        location: "Block A, Floor 2"
    }
];

const DoctorsPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-slate-50 font-sans py-12 md:py-20">
            <div className="container mx-auto px-4 md:px-6">

                {/* Header Section */}
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 animate-fade-in-up">
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
                        Meet Our Specialists
                    </h1>
                    <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
                        Our team of expert doctors is dedicated to providing the best medical care.
                        Book an appointment with our specialists today.
                    </p>
                </div>

                {/* Doctors Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {doctors.map((doctor, index) => (
                        <Card
                            key={doctor.id}
                            className="group border-0 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden bg-white animate-fade-in-up"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="relative h-80 overflow-hidden bg-slate-100">
                                <img
                                    src={doctor.image}
                                    alt={doctor.name}
                                    className="w-full h-full object-contain p-2 transition-transform duration-500"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                    <span className="text-sm font-semibold text-slate-700">{doctor.rating}</span>
                                </div>
                                {doctor.availability.includes("Today") && (
                                    <div className="absolute top-4 left-4 bg-green-500/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium shadow-sm">
                                        {doctor.availability}
                                    </div>
                                )}
                            </div>

                            <CardContent className="p-6">
                                <div className="mb-4">
                                    <Badge variant="secondary" className="mb-2 bg-blue-50 text-blue-600 hover:bg-blue-100 border-none">
                                        {doctor.specialty}
                                    </Badge>
                                    <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                                        {doctor.name}
                                    </h3>
                                    <div className="flex items-center text-sm text-slate-500 mb-4 gap-4">
                                        <span className="flex items-center gap-1">
                                            <Stethoscope className="w-4 h-4" /> {doctor.experience}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <MapPin className="w-4 h-4" /> {doctor.location}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <Button
                                        onClick={() => navigate("/patient/appointments")}
                                        className="flex-1 bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-lg shadow-slate-200"
                                    >
                                        Book Appointment
                                    </Button>
                                    <Button variant="outline" className="px-3 rounded-xl border-slate-200 hover:bg-slate-50">
                                        Profile
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default DoctorsPage;
