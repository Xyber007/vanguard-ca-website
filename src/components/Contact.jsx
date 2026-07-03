import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    turnover: 'under-5cr',
    treatment: 'tax-optimization',
    date: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const treatmentsList = [
    { value: 'tax-optimization', label: 'Corporate Tax Optimization' },
    { value: 'statutory-audit', label: 'Statutory or CARO Audit' },
    { value: 'gst-advisory', label: 'GST Representation & Audit' },
    { value: 'virtual-cfo', label: 'Virtual CFO Retainer Support' },
    { value: 'startup-valuation', label: 'Startup Valuation & Due Diligence' },
    { value: 'general-consult', label: 'General Corporate Consultation' }
  ];

  const turnoverOptions = [
    { value: 'under-5cr', label: 'Under ₹5 Crores' },
    { value: '5cr-25cr', label: '₹5 Crores - ₹25 Crores' },
    { value: '25cr-100cr', label: '₹25 Crores - ₹100 Crores' },
    { value: 'above-100cr', label: 'Above ₹100 Crores' }
  ];

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full Name / Company Representative is required';
    
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone.replace(/[\s-]/g, ''))) {
      tempErrors.phone = 'Please enter a valid 10-digit Indian phone number';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = 'Corporate Email is required';
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Please enter a valid corporate email address';
    }

    if (!formData.date) tempErrors.date = 'Preferred Consultation Date is required';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#FCFBFA] relative overflow-hidden">
      
      {/* Decorative gradients */}
      <div className="absolute top-0 right-0 w-1/4 h-full bg-[#f6f4ed] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Direct info & Map */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Section Tag */}
              <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-luxury-600 mb-3 block">
                Partner with Vanguard
              </span>
              
              {/* Title */}
              <h2 className="font-serif text-3xl md:text-4xl text-primary-950 font-normal leading-tight mb-8">
                Protect and Structure <br />
                <span className="italic font-light text-luxury-500">Your Corporate Growth</span>
              </h2>

              {/* Direct Details */}
              <div className="space-y-6 mb-12">
                <a href="tel:+912068765432" className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-luxury-100/50 text-luxury-600 flex items-center justify-center shrink-0 group-hover:bg-primary-900 group-hover:text-luxury-400 transition-all duration-300">
                    <Phone size={16} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] tracking-wider uppercase text-primary-800/50 font-bold">Board Line</span>
                    <span className="text-xs md:text-sm font-semibold text-primary-950 group-hover:text-luxury-600 transition-colors">+91 20 6876 5432</span>
                  </div>
                </a>

                <a href="mailto:consulting@vanguardcapune.in" className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-luxury-100/50 text-luxury-600 flex items-center justify-center shrink-0 group-hover:bg-primary-900 group-hover:text-luxury-400 transition-all duration-300">
                    <Mail size={16} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] tracking-wider uppercase text-primary-800/50 font-bold">Write Email</span>
                    <span className="text-xs md:text-sm font-semibold text-primary-950 group-hover:text-luxury-600 transition-colors">consulting@vanguardcapune.in</span>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-luxury-100/50 text-luxury-600 flex items-center justify-center shrink-0">
                    <MapPin size={16} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] tracking-wider uppercase text-primary-800/50 font-bold">Visit Offices</span>
                    <span className="text-xs md:text-sm font-semibold text-primary-950 leading-relaxed">
                      Suite 402, Platinum Towers, Lane 5, <br />
                      Baner Road, Pune, MH - 411045
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-luxury-100/50 text-luxury-600 flex items-center justify-center shrink-0">
                    <Clock size={16} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] tracking-wider uppercase text-primary-800/50 font-bold">Office Hours</span>
                    <span className="text-xs md:text-sm font-semibold text-primary-950 leading-relaxed">
                      Mon - Sat: 9:30 AM - 6:30 PM <br />
                      <span className="text-luxury-500 font-medium">Sunday: Closed</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Card */}
            <div className="w-full aspect-[16/9] rounded-[2rem] overflow-hidden border border-luxury-300 shadow-lg relative bg-luxury-100">
              <iframe
                title="Vanguard Office Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.261317772421!2d73.7915!3d18.5598!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m3!2d18.5598!3d73.7915!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-none pointer-events-auto"
                style={{ filter: 'grayscale(1) opacity(0.8) contrast(1.1) invert(0.05)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Appointment Form */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <div className="bg-white border border-luxury-200/50 shadow-xl rounded-[2.5rem] p-8 md:p-12 w-full relative min-h-[500px] flex flex-col justify-center">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-primary-950 mb-2">Request Advisory Consultation</h3>
                      <p className="text-xs text-primary-800/60 font-light">
                        Provide your financial parameters below. Our tax partner will reach out to confirm your slot.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="name" className="text-[10px] tracking-widest uppercase font-bold text-primary-800/80">Representative Name *</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Rajesh Patil (Director)"
                          className={`px-4 py-3 rounded-xl border text-xs text-primary-950 placeholder-primary-800/30 focus:outline-none focus:border-luxury-500 bg-[#FCFBFA] transition-colors ${
                            errors.name ? 'border-red-400 focus:border-red-400' : 'border-luxury-200'
                          }`}
                        />
                        {errors.name && (
                          <span className="text-[9px] text-red-500 flex items-center gap-1 mt-0.5">
                            <AlertCircle size={10} /> {errors.name}
                          </span>
                        )}
                      </div>

                      {/* Phone input */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="phone" className="text-[10px] tracking-widest uppercase font-bold text-primary-800/80">Mobile Number *</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="98765 43210"
                          className={`px-4 py-3 rounded-xl border text-xs text-primary-950 placeholder-primary-800/30 focus:outline-none focus:border-luxury-500 bg-[#FCFBFA] transition-colors ${
                            errors.phone ? 'border-red-400 focus:border-red-400' : 'border-luxury-200'
                          }`}
                        />
                        {errors.phone && (
                          <span className="text-[9px] text-red-500 flex items-center gap-1 mt-0.5">
                            <AlertCircle size={10} /> {errors.phone}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Email input */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-[10px] tracking-widest uppercase font-bold text-primary-800/80">Corporate Email *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="rajesh@pune-tech.com"
                          className={`px-4 py-3 rounded-xl border text-xs text-primary-950 placeholder-primary-800/30 focus:outline-none focus:border-luxury-500 bg-[#FCFBFA] transition-colors ${
                            errors.email ? 'border-red-400 focus:border-red-400' : 'border-luxury-200'
                          }`}
                        />
                        {errors.email && (
                          <span className="text-[9px] text-red-500 flex items-center gap-1 mt-0.5">
                            <AlertCircle size={10} /> {errors.email}
                          </span>
                        )}
                      </div>

                      {/* Annual Turnover select */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="turnover" className="text-[10px] tracking-widest uppercase font-bold text-primary-800/80">Annual Turnover *</label>
                        <select
                          id="turnover"
                          name="turnover"
                          value={formData.turnover}
                          onChange={handleChange}
                          className="px-4 py-3 rounded-xl border border-luxury-200 text-xs text-primary-950 bg-[#FCFBFA] focus:outline-none focus:border-luxury-500 transition-colors"
                        >
                          {turnoverOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Service select */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="treatment" className="text-[10px] tracking-widest uppercase font-bold text-primary-800/80">Advisory Service</label>
                        <select
                          id="treatment"
                          name="treatment"
                          value={formData.treatment}
                          onChange={handleChange}
                          className="px-4 py-3 rounded-xl border border-luxury-200 text-xs text-primary-950 bg-[#FCFBFA] focus:outline-none focus:border-luxury-500 transition-colors"
                        >
                          {treatmentsList.map((t) => (
                            <option key={t.value} value={t.value}>{t.label}</option>
                          ))}
                        </select>
                      </div>

                      {/* Preferred Date */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="date" className="text-[10px] tracking-widest uppercase font-bold text-primary-800/80">Preferred Consult Date *</label>
                        <input
                          type="date"
                          id="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          className={`px-4 py-3 rounded-xl border text-xs text-primary-950 bg-[#FCFBFA] focus:outline-none focus:border-luxury-500 transition-colors ${
                            errors.date ? 'border-red-400 focus:border-red-400' : 'border-luxury-200'
                          }`}
                        />
                        {errors.date && (
                          <span className="text-[9px] text-red-500 flex items-center gap-1 mt-0.5">
                            <AlertCircle size={10} /> {errors.date}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Message textarea */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="message" className="text-[10px] tracking-widest uppercase font-bold text-primary-800/80">Message / Structural Concerns (Optional)</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={3}
                        placeholder="We are looking to review our inter-state GST credit reconciliation..."
                        className="px-4 py-3 rounded-xl border border-luxury-200 text-xs text-primary-950 placeholder-primary-800/30 focus:outline-none focus:border-luxury-500 bg-[#FCFBFA] transition-colors resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-primary-900 hover:bg-primary-800 text-luxury-100 py-4 rounded-xl text-xs font-semibold uppercase tracking-widest transition-colors duration-300 shadow-lg cursor-pointer"
                    >
                      Request Consultation
                    </button>

                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center flex flex-col items-center max-w-sm mx-auto"
                  >
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                      className="w-16 h-16 rounded-full bg-luxury-100 text-luxury-600 flex items-center justify-center mb-6"
                    >
                      <CheckCircle2 size={36} />
                    </motion.div>

                    <h3 className="font-serif text-2xl font-semibold text-primary-950 mb-3">Consultation Requested!</h3>
                    
                    <p className="text-xs md:text-sm text-primary-800/80 leading-relaxed font-light mb-8">
                      Thank you for contacting Vanguard, **{formData.name}**. 
                      <br /><br />
                      Our senior tax partner will reach out to you at your corporate email **{formData.email}** or phone **+91 {formData.phone}** within 2 hours to confirm your consultation schedule for **{formData.date}**.
                    </p>

                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          phone: '',
                          email: '',
                          turnover: 'under-5cr',
                          treatment: 'tax-optimization',
                          date: '',
                          message: ''
                        });
                      }}
                      className="border border-luxury-400 text-luxury-600 px-6 py-2.5 rounded-full text-[10px] tracking-widest uppercase font-semibold hover:bg-luxury-100 transition-colors cursor-pointer"
                    >
                      Schedule Another Consult
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
