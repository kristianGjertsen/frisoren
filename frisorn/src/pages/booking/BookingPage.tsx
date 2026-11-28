function BookingPage() {
  return (
    <section className="space-y-6">
        <h1 className="text-center font-secondary text-3xl text-text sm:text-4xl">
        Bestill time
      </h1>
      <iframe
        title="Bestill time hos Frisørn"
        src="https://bestill.timma.no/reservation/frisornas"
        className="block h-[800px] w-full border-0"
      />
    </section>
  )
}

export default BookingPage
