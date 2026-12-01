import { useState, type FormEvent } from "react";
import { SHOP_INFO, type ServiceItem } from "../data/shopData";
import "./BookingForm.css";

interface BookingState {
  name: string;
  phone: string;
  vehicle: string;
  serviceId: string;
  preferredDate: string;
  notes: string;
}

const INITIAL_FORM: BookingState = {
  name: "",
  phone: "",
  vehicle: "",
  serviceId: "",
  preferredDate: "",
  notes: "",
};

interface BookingFormProps {
  services: ServiceItem[];
}

export function BookingForm({ services }: BookingFormProps) {
  const [form, setForm] = useState<BookingState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedService =
    services.find((item) => item.id === form.serviceId) ?? services[0];

  const GOOGLE_SCRIPT_URL = import.meta.env.VITE_WEB_URL_SCRIPT_SHEETS;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!GOOGLE_SCRIPT_URL) {
      console.error("WEB_URL_SCRIPT_SHEETS no está configurada.");
      return;
    }

    setIsSubmitting(true);

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify({ ...form, serviceId: selectedService.id }),
      });

      setSubmitted(true);
    } catch (error) {
      console.error("Error al enviar formulario: ", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setSubmitted(false);
  };

  return (
    <section className="section booking-section" id="booking">
      <div className="container booking-grid">
        <div className="booking-info">
          <span className="section-eyebrow">Reserva Online</span>
          <h2 className="section-title">Solicite un presupuesto o una cita</h2>
          <p className="section-subtitle">
            Dinos qué necesita tu vehículo y elige el día que prefieras.
            Confirmaremos tu cita por teléfono o mensaje de texto.
          </p>

          <div className="estimate-preview">
            <span className="estimate-badge">Estimación en tiempo real</span>
            <h3>{selectedService.title}</h3>
            <p>{selectedService.description}</p>
            <div className="estimate-details">
              <div>
                <span>Precio estimado</span>
                <strong>{selectedService.priceRange}</strong>
              </div>
              <div>
                <span>Tiempo aproximado</span>
                <strong>{selectedService.turnaround}</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="booking-card">
          {submitted ? (
            <div className="booking-success" role="status">
              <span className="success-icon" aria-hidden="true">
                ✓
              </span>
              <h3>¡Pedido recibido!</h3>
              <p>
                Gracias, <strong>{form.name}</strong>. Nuestro asesor de
                servicio se pondrá en contacto con usted en{" "}
                <strong>{form.phone}</strong> para confirmar tu{" "}
                <strong>{selectedService.title}</strong> para tu{" "}
                <strong>{form.vehicle}</strong>.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleReset}
              >
                Enviar otro pedido
              </button>
            </div>
          ) : (
            <form className="booking-form" onSubmit={handleSubmit}>
              <fieldset disabled={isSubmitting} className="form-fieldset">
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="customer-name">Nombre completo</label>
                    <input
                      id="customer-name"
                      type="text"
                      required
                      placeholder="Alex Rivera"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="customer-phone">Número de teléfono</label>
                    <input
                      id="customer-phone"
                      type="tel"
                      required
                      placeholder="951 000 832"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="vehicle-info">
                      Vehículo (Año / Marca / Modelo)
                    </label>
                    <input
                      id="vehicle-info"
                      type="text"
                      required
                      placeholder="2020 Honda Civic"
                      value={form.vehicle}
                      onChange={(e) =>
                        setForm({ ...form, vehicle: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="preferred-date">Día preferido</label>
                    <input
                      id="preferred-date"
                      type="date"
                      required
                      value={form.preferredDate}
                      onChange={(e) =>
                        setForm({ ...form, preferredDate: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="service-select">Seleccionar servicio</label>
                  <select
                    id="service-select"
                    value={selectedService.id}
                    onChange={(e) =>
                      setForm({ ...form, serviceId: e.target.value })
                    }
                  >
                    {services.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.title} ({service.priceRange})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="service-notes">
                    Síntomas o notas (Opcional)
                  </label>
                  <textarea
                    id="service-notes"
                    rows={3}
                    placeholder="Cualquier ruido, luz de advertencia o petición especial..."
                    value={form.notes}
                    onChange={(e) =>
                      setForm({ ...form, notes: e.target.value })
                    }
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Enviando solicitud..." : "Solicitar cita"}
                </button>
                <p className="form-footnote">
                  ¿Necesitas ayuda inmediata? Llámanos directamente a{" "}
                  {SHOP_INFO.phone}.
                </p>
              </fieldset>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}