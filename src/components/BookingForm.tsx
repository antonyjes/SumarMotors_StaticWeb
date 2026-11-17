import { useState, type FormEvent } from "react";
import { SERVICES, SHOP_INFO } from "../data/shopData";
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
  serviceId: SERVICES[0].id,
  preferredDate: "",
  notes: "",
};

export function BookingForm() {
  const [form, setForm] = useState<BookingState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const selectedService =
    SERVICES.find((item) => item.id === form.serviceId) ?? SERVICES[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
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
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="customer-name">Nombre completo</label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    placeholder="Alex Rivera"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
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
                  value={form.serviceId}
                  onChange={(e) =>
                    setForm({ ...form, serviceId: e.target.value })
                  }
                >
                  {SERVICES.map((service) => (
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
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </div>

              <button type="submit" className="btn btn-primary submit-btn">
                Solicitar cita
              </button>
              <p className="form-footnote">
                ¿Necesitas ayuda inmediata? Llámanos directamente a{" "}
                {SHOP_INFO.phone}.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}