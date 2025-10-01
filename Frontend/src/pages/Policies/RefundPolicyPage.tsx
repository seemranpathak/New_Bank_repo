export default function RefundPolicyPage() {
  return (
    <section className="min-h-[100vh] w-full rounded-3xl bg-white shadow p-8">
      <div className="border-b pb-6 mb-6 flex justify-between">
        <h3 className="text-4xl font-bold text-indigo-600">Cancellation Policy</h3>
        <p className="mt-2 text-gray-600">Last updated on Oct 1st, 2025</p>
      </div>

      <div className="border p-3 rounded">
              <p className="mb-4">
        <strong>PROFICIENT LAW JUNCTION LLP</strong> is committed to providing professional legal services and maintaining transparency with clients. This policy governs cancellations related to the legal services we offer.
      </p>

      <ol className="list-decimal list-inside space-y-4">
        <li>
          <strong>Service Cancellation:</strong> Cancellation requests will be considered only if made <strong>before the commencement of the legal service</strong>. Once legal work has begun or a scheduled consultation/engagement has been confirmed, cancellation requests will <strong>not be accepted</strong>, as resources and professional time have already been allocated.
        </li>

        <li>
          <strong>No Refund Policy:</strong> All payments made for legal services are <strong>non-refundable</strong>, regardless of the stage of service. Clients are encouraged to fully review the scope of services and consult with our team before making any payments.
        </li>

        <li>
          <strong>Service Adjustments:</strong> In exceptional cases, where a service cannot be provided as agreed, our team may offer <strong>rescheduling or alternative arrangements</strong>, at the discretion of PROFICIENT LAW JUNCTION LLP.
        </li>

        <li>
          <strong>Governing Terms:</strong> All cancellations are subject to these terms and the laws of India. Decisions regarding cancellations or adjustments are at the discretion of PROFICIENT LAW JUNCTION LLP, ensuring fairness while maintaining professional standards.
        </li>
      </ol>
      </div>
    </section>
  )
}
