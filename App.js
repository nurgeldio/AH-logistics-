import { Mail, Phone, MapPin, Truck } from "lucide-react";

export default function AmatlyHereket() {
  return (
    <div style={{ padding: '2rem' }}>
      <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>“Amatly Hereket” Hususy Kärhana</h1>
        <p>Ekspeditorçylyk, Ýük daşaýyş, sürüjiler üçin wiza hyzmatlary</p>
      </header>

      <section style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', flex: '1 0 30%' }}>
          <Truck /> 
          <h2>Ekspeditorçylyk Hyzmatlary</h2>
          <p>Ýükleriňizi çalt we ygtybarly gurama arkaly ugratmak hyzmaty.</p>
        </div>
        <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', flex: '1 0 30%' }}>
          <Truck />
          <h2>Ýük Daşaýyş</h2>
          <p>Türkmenistan we sebit ýurtlaryna daşaýyş hyzmatlary.</p>
        </div>
        <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', flex: '1 0 30%' }}>
          <Truck />
          <h2>Wiza Hyzmatlary</h2>
          <p>Sürüjiler üçin daşary ýurtlara wiza almakda kömek.</p>
        </div>
      </section>

      <section style={{ marginTop: '3rem', textAlign: 'center' }}>
        <h2>Habarlaşmak üçin</h2>
        <p><MapPin /> Aşgabat</p>
        <p><Phone /> +99364478671 / +99371688886</p>
        <p><Mail /> amatlyhereket@gmail.com</p>
      </section>
    </div>
  );
}