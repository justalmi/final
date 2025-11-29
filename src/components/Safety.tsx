import { ImageWithFallback } from './figma/ImageWithFallback';

export function Safety() {
  return (
    <section id="safety" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 rounded-full mb-4" style={{ backgroundColor: 'var(--color-secondary)' }}>
            <span style={{ color: 'var(--color-primary-dark)' }}>✓ Безопасные платежи</span>
          </div>
          <h2 style={{ color: 'var(--color-text-dark)' }} className="mb-4">
            Безопасность сделки
          </h2>
          <p style={{ color: 'var(--color-text-gray)' }} className="max-w-3xl mx-auto">
            Мы гарантируем безопасность каждой транзакции. Ваши деньги защищены до полного завершения работ.
          </p>
        </div>

        {/* Safety Features */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 - Secure Storage */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
            <div className="relative h-64">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cmUlMjBwYXltZW50fGVufDF8fHx8MTc2NDM4MTAyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Безопасное хранение средств"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute top-4 left-4 w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--color-primary)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </div>
            </div>
            <div className="p-6">
              <h3 className="mb-3" style={{ color: 'var(--color-text-dark)' }}>
                Безопасное хранение
              </h3>
              <p style={{ color: 'var(--color-text-gray)' }}>
                Ваши деньги не попадают напрямую к подрядчику. Они надежно хранятся на нашем защищенном счете до момента завершения работ.
              </p>
            </div>
          </div>

          {/* Feature 2 - Payment on Completion */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
            <div className="relative h-64">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1698047681820-f26b00b6c639?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kc2hha2UlMjBhZ3JlZW1lbnR8ZW58MXx8fHwxNzY0MzU2MzA3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Оплата по завершению"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute top-4 left-4 w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--color-primary)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
            </div>
            <div className="p-6">
              <h3 className="mb-3" style={{ color: 'var(--color-text-dark)' }}>
                Выплата после завершения
              </h3>
              <p style={{ color: 'var(--color-text-gray)' }}>
                Подрядчик получает оплату только после успешного выполнения всех работ и вашего подтверждения качества.
              </p>
            </div>
          </div>

          {/* Feature 3 - Money Back Guarantee */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
            <div className="relative h-64">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1722404929782-17af1230ad7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb25leSUyMHNhZmV0eXxlbnwxfHx8fDE3NjQzODEwMjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Возврат средств"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute top-4 left-4 w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--color-primary)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                  <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
              </div>
            </div>
            <div className="p-6">
              <h3 className="mb-3" style={{ color: 'var(--color-text-dark)' }}>
                Гарантия возврата
              </h3>
              <p style={{ color: 'var(--color-text-gray)' }}>
                Если что-то пойдет не так и работы не будут выполнены должным образом, ваши деньги гарантированно вернутся к вам.
              </p>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 p-8 rounded-2xl" style={{ backgroundColor: 'var(--color-bg-light)' }}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'var(--color-primary)' }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <div>
                <h3 className="mb-1" style={{ color: 'var(--color-text-dark)' }}>
                  Защита на всех этапах
                </h3>
                <p style={{ color: 'var(--color-text-gray)' }}>
                  Наша система обеспечивает безопасность транзакций на каждом этапе выполнения работ
                </p>
              </div>
            </div>
            <button className="px-8 py-4 rounded-lg text-white transition-opacity hover:opacity-90 whitespace-nowrap" style={{ backgroundColor: 'var(--color-primary)' }}>
              Узнать подробнее
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
