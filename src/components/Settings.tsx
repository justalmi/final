import { useState, useRef, useEffect } from 'react';
import { CitySelector } from './CitySelector';
import { Footer } from './Footer';
import logo from 'figma:asset/fa5dfa08ef81b998e977a8cb3df0cc6c3bf0275b.png';

interface SettingsProps {
  onNavigateToHome: () => void;
  onNavigateToMyOrders: () => void;
  onLogout: () => void;
}

export function Settings({ onNavigateToHome, onNavigateToMyOrders, onLogout }: SettingsProps) {
  const [currentCity, setCurrentCity] = useState('Хабаровск');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [address, setAddress] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
  });
  const profileMenuRef = useRef<HTMLDivElement>(null);

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSaveSettings = () => {
    console.log('Saving settings:', {
      city: currentCity,
      address,
      phoneNumber,
      email,
      notifications,
    });
    alert('Настройки сохранены!');
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-bg-light)' }}>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md border-b" style={{ borderColor: 'var(--color-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-4">
              <button 
                onClick={onNavigateToHome}
                className="transition-opacity hover:opacity-80 cursor-pointer"
              >
                <img src={logo} alt="Brandoma Deal Logo" className="h-12 w-auto" />
              </button>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <button
                onClick={onNavigateToHome}
                className="transition-colors hover:opacity-80"
                style={{ color: 'var(--color-text-gray)' }}
              >
                Главная
              </button>
              <button
                className="transition-colors hover:opacity-80"
                style={{ color: 'var(--color-text-gray)' }}
              >
                Помощь
              </button>
            </nav>

            {/* User Avatar with Dropdown */}
            <div className="hidden md:flex items-center gap-3">
              <div className="relative" ref={profileMenuRef}>
                <button
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'var(--color-secondary)' }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                  </div>
                  <span style={{ color: 'var(--color-text-dark)' }}>Гость</span>
                  <svg 
                    width="16" 
                    height="16" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="var(--color-text-gray)" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    className={`transition-transform ${isProfileMenuOpen ? 'rotate-180' : ''}`}
                  >
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </button>

                {/* Profile Dropdown Menu */}
                {isProfileMenuOpen && (
                  <div 
                    className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl py-2 border"
                    style={{ borderColor: 'var(--color-secondary)' }}
                  >
                    <a
                      href="#notifications"
                      className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-gray-50"
                      style={{ color: 'var(--color-text-dark)' }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                        <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                      </svg>
                      Уведомления
                    </a>
                    <a
                      href="#messages"
                      className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-gray-50"
                      style={{ color: 'var(--color-text-dark)' }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                      </svg>
                      Сообщения
                    </a>
                    <button
                      onClick={onNavigateToMyOrders}
                      className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-gray-50 w-full text-left"
                      style={{ color: 'var(--color-text-dark)' }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                        <polyline points="14 2 14 8 20 8"/>
                      </svg>
                      Мои заявки
                    </button>
                    <a
                      href="#settings"
                      className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-gray-50"
                      style={{ color: 'var(--color-text-dark)' }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="3"/>
                        <path d="M12 2v2m0 16v2m8.66-10h2m-20 0h2m15.07-6.93l-1.41 1.41M5.34 18.66l-1.41 1.41m15.07 0l-1.41-1.41M5.34 5.34L3.93 3.93"/>
                      </svg>
                      Настройки
                    </a>
                    <div className="border-t my-2" style={{ borderColor: 'var(--color-secondary)' }}></div>
                    <button
                      onClick={onLogout}
                      className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-red-50 w-full text-left"
                      style={{ color: '#dc2626' }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                        <polyline points="16 17 21 12 16 7"/>
                        <line x1="21" y1="12" x2="9" y2="12"/>
                      </svg>
                      Выйти
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{ color: 'var(--color-text-dark)' }}
            >
              {isMenuOpen ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="12" x2="21" y2="12"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <line x1="3" y1="18" x2="21" y2="18"/>
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-6">
              <nav className="flex flex-col gap-4">
                <button
                  onClick={onNavigateToHome}
                  className="py-2 transition-colors hover:opacity-80 text-left"
                  style={{ color: 'var(--color-text-gray)' }}
                >
                  Главная
                </button>
                <button
                  className="py-2 transition-colors hover:opacity-80 text-left"
                  style={{ color: 'var(--color-text-gray)' }}
                >
                  Помощь
                </button>
                <div className="border-t pt-4" style={{ borderColor: 'var(--color-secondary)' }}>
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      onLogout();
                    }}
                    className="mt-4 px-6 py-3 rounded-lg text-center transition-all hover:shadow-md text-white w-full"
                    style={{ backgroundColor: '#dc2626' }}
                  >
                    Выйти
                  </button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="mb-8">
            <h1 style={{ color: 'var(--color-text-dark)' }} className="mb-2">
              Настройки
            </h1>
            <p style={{ color: 'var(--color-text-gray)' }}>
              Управляйте своим профилем и предпочтениями
            </p>
          </div>

          {/* Settings Sections */}
          <div className="space-y-6">
            {/* Location Settings */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="mb-4 flex items-center gap-2" style={{ color: 'var(--color-text-dark)' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                Местоположение
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block mb-2 text-sm" style={{ color: 'var(--color-text-gray)' }}>
                    Город
                  </label>
                  <CitySelector currentCity={currentCity} onCityChange={setCurrentCity} />
                </div>
                <div>
                  <label className="block mb-2 text-sm" style={{ color: 'var(--color-text-gray)' }}>
                    Адрес
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Введите ваш адрес"
                    className="w-full px-4 py-3 rounded-lg border-2 outline-none transition-colors"
                    style={{
                      borderColor: 'var(--color-secondary)',
                      color: 'var(--color-text-dark)',
                      backgroundColor: 'white',
                    }}
                  />
                </div>
              </div>
            </div>



            {/* Contact Settings */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="mb-4 flex items-center gap-2" style={{ color: 'var(--color-text-dark)' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                Контактная информация
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block mb-2 text-sm" style={{ color: 'var(--color-text-gray)' }}>
                    Номер телефона
                  </label>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+7 (999) 123-45-67"
                    className="w-full px-4 py-3 rounded-lg border-2 outline-none transition-colors"
                    style={{
                      borderColor: 'var(--color-secondary)',
                      color: 'var(--color-text-dark)',
                      backgroundColor: 'white',
                    }}
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm" style={{ color: 'var(--color-text-gray)' }}>
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-lg border-2 outline-none transition-colors"
                    style={{
                      borderColor: 'var(--color-secondary)',
                      color: 'var(--color-text-dark)',
                      backgroundColor: 'white',
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Notifications Settings */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="mb-4 flex items-center gap-2" style={{ color: 'var(--color-text-dark)' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>
                Уведомления
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p style={{ color: 'var(--color-text-dark)' }}>Email уведомления</p>
                    <p className="text-sm" style={{ color: 'var(--color-text-gray)' }}>Получать уведомления на почту</p>
                  </div>
                  <button
                    onClick={() => setNotifications({ ...notifications, email: !notifications.email })}
                    className={`w-14 h-8 rounded-full transition-colors ${
                      notifications.email ? '' : 'bg-gray-300'
                    }`}
                    style={{ backgroundColor: notifications.email ? 'var(--color-primary)' : undefined }}
                  >
                    <div
                      className={`w-6 h-6 rounded-full bg-white shadow-md transition-transform ${
                        notifications.email ? 'translate-x-7' : 'translate-x-1'
                      }`}
                    ></div>
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p style={{ color: 'var(--color-text-dark)' }}>SMS уведомления</p>
                    <p className="text-sm" style={{ color: 'var(--color-text-gray)' }}>Получать SMS оповещения</p>
                  </div>
                  <button
                    onClick={() => setNotifications({ ...notifications, sms: !notifications.sms })}
                    className={`w-14 h-8 rounded-full transition-colors ${
                      notifications.sms ? '' : 'bg-gray-300'
                    }`}
                    style={{ backgroundColor: notifications.sms ? 'var(--color-primary)' : undefined }}
                  >
                    <div
                      className={`w-6 h-6 rounded-full bg-white shadow-md transition-transform ${
                        notifications.sms ? 'translate-x-7' : 'translate-x-1'
                      }`}
                    ></div>
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p style={{ color: 'var(--color-text-dark)' }}>Push уведомления</p>
                    <p className="text-sm" style={{ color: 'var(--color-text-gray)' }}>Получать уведомления в браузере</p>
                  </div>
                  <button
                    onClick={() => setNotifications({ ...notifications, push: !notifications.push })}
                    className={`w-14 h-8 rounded-full transition-colors ${
                      notifications.push ? '' : 'bg-gray-300'
                    }`}
                    style={{ backgroundColor: notifications.push ? 'var(--color-primary)' : undefined }}
                  >
                    <div
                      className={`w-6 h-6 rounded-full bg-white shadow-md transition-transform ${
                        notifications.push ? 'translate-x-7' : 'translate-x-1'
                      }`}
                    ></div>
                  </button>
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex gap-4">
              <button
                onClick={handleSaveSettings}
                className="flex-1 px-8 py-4 rounded-lg text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                Сохранить изменения
              </button>
              <button
                onClick={onNavigateToHome}
                className="px-8 py-4 rounded-lg border-2 transition-all hover:shadow-md"
                style={{
                  borderColor: 'var(--color-secondary)',
                  color: 'var(--color-text-dark)',
                }}
              >
                Отмена
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer onNavigateToHome={onNavigateToHome} />
    </div>
  );
}
