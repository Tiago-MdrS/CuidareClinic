import { useState } from 'react';
import { especialidades, profissionais } from '../utils/agendamento';
import type { Especialidade } from '../utils/agendamento';

import '../styles/agendamento.css';

function Agendamento() {
  const [especialidade, setEspecialidade] =
    useState<Especialidade | ''>('');

  const [profissional, setProfissional] = useState('');
  const [data, setData] = useState('');
  const [horario, setHorario] = useState('');
  const [tipo, setTipo] = useState('');
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');

  const profissionaisFiltrados = profissionais.filter(
    (item) => item.especialidade === especialidade
  );

  const profissionalSelecionado = profissionais.find(
    (item) => item.id === profissional
  );

  const datasDisponiveis =
    profissionalSelecionado?.disponibilidades ?? [];

  const horariosDisponiveis =
    datasDisponiveis.find((item) => item.data === data)?.horarios ?? [];

  function enviarWhatsApp() {
    if (
      !especialidade ||
      !profissionalSelecionado ||
      !tipo ||
      !data ||
      !horario ||
      !nome.trim() ||
      !telefone.trim()
    ) {
      alert('Preencha todos os campos do agendamento.');
      return;
    }

    const mensagem = `
Olá! Gostaria de solicitar um agendamento na Cuidare Clinic.

Nome: ${nome}
Telefone: ${telefone}
Especialidade: ${especialidade}
Profissional: ${profissionalSelecionado.nome}
Atendimento: ${tipo}
Data: ${data.split('-').reverse().join('/')}
Horário: ${horario}

Aguardo a confirmação. Obrigado!
    `;

    const url = `https://wa.me/5599981716498?text=${encodeURIComponent(mensagem)}`;

    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <section className="agendamento section" id="agendar">
      <div className="section-heading">
        <span className="eyebrow">AGENDAMENTO ONLINE</span>

        <h2>
          Agende sua <span>consulta.</span>
        </h2>

        <p>
          Escolha a especialidade, o profissional e
          o melhor horário para você.
        </p>
      </div>

      <div className="agendamento-card">
        <div className="form-group">
          <label>1. Escolha a especialidade</label>

          <select
            value={especialidade}
            onChange={(e) => {
              setEspecialidade(e.target.value as Especialidade);
              setProfissional('');
              setData('');
              setHorario('');
              setTipo('');
            }}
          >
            <option value="">Selecione uma especialidade</option>

            {especialidades.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {especialidade && (
          <div className="form-group">
            <label>2. Escolha o profissional</label>

            <select
              value={profissional}
              onChange={(e) => {
                setProfissional(e.target.value);
                setData('');
                setHorario('');
                setTipo('');
              }}
            >
              <option value="">Selecione o profissional</option>

              {profissionaisFiltrados.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.nome}
                </option>
              ))}
            </select>
          </div>
        )}

        {profissional && (
          <>
            <div className="form-group">
              <label>3. Tipo de atendimento</label>

              <select
                value={tipo}
                onChange={(e) => setTipo(e.target.value)}
              >
                <option value="">Selecione</option>
                <option value="Primeira consulta">Primeira consulta</option>
                <option value="Retorno">Retorno</option>
              </select>
            </div>

            <div className="form-group">
              <label>4. Escolha a data</label>

              <select
                value={data}
                onChange={(e) => {
                  setData(e.target.value);
                  setHorario('');
                }}
              >
                <option value="">Selecione uma data</option>

                {datasDisponiveis.map((item) => (
                  <option key={item.data} value={item.data}>
                    {item.data.split('-').reverse().join('/')}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        {data && (
          <div className="form-group">
            <label>5. Escolha o horário</label>

            <div className="horarios-grid">
              {horariosDisponiveis.map((hora) => (
                <button
                  type="button"
                  key={hora}
                  className={`horario-button ${
                    horario === hora ? 'selected' : ''
                  }`}
                  onClick={() => setHorario(hora)}
                >
                  {hora}
                </button>
              ))}
            </div>
          </div>
        )}

        {horario && (
          <>
            <div className="form-group">
              <label>6. Seu nome completo</label>

              <input
                type="text"
                placeholder="Digite seu nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>7. Seu telefone</label>

              <input
                type="tel"
                placeholder="(99) 99999-9999"
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
              />
            </div>

            <button
              type="button"
              className="agendamento-submit"
              onClick={enviarWhatsApp}
            >
              Solicitar pelo WhatsApp →
            </button>
          </>
        )}

        <p className="agendamento-notice">
          Os horários apresentados são demonstrativos.
          O agendamento será confirmado pela clínica.
        </p>
      </div>
    </section>
  );
}

export default Agendamento;
