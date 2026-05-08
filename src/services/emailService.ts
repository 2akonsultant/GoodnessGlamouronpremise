export interface BookingData {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  appointmentDate: string;
  appointmentTime: string;
  services: string[];
  totalAmount: number;
  notes: string;
  timestamp: string;
}

export async function sendBookingEmail(data: Partial<BookingData>): Promise<boolean> {
  try {
    const response = await fetch("/api/booking", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...data,
        id: data.id || Math.random().toString(36).substring(2, 9),
        timestamp: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to send booking");
    }

    const result = await response.json();
    return result.emailSent || result.customerEmailSent;
  } catch (error) {
    console.error("Booking client error:", error);
    return false;
  }
}

export async function sendContactEmail(data: any): Promise<boolean> {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...data,
        timestamp: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
        throw new Error("Failed to send contact");
    }

    const result = await response.json();
    return result.success;
  } catch (error) {
    console.error("Contact client error:", error);
    return false;
  }
}
