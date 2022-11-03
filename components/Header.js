import React, { useEffect, useState, useRef, useContext } from "react";
import { gql, useMutation } from "@apollo/client";
import { Modal, Form, Input, Radio, Button } from "antd";
import { toast, ToastContainer } from "react-toastify";
import Doctores from "./Options/Doctores";
import Datetime from "react-datetime";
import moment from "moment";
import Nosotros from "./Options/Nosotros";
import Pacientes from "./Options/Pacientes";
import Doctores__mobile from "./Options/Doctores__mobile";
import Nosotros__mobile from "./Options/Nosotros__mobile";
import Pacientes__mobile from "./Options/Pacientes__mobile";
import Image from "next/image";
import "react-datetime/css/react-datetime.css";

import CategoriaContext from "../context/categoria/CategoriaContext";
import HoraContext from "../context/hora/HoraContext";

import * as Yup from "yup";
import { useFormik } from "formik";

import logo from "../public/logo.svg";
import Search from "./Search";
import Link from "next/link";
import SelectCategoria from "./Select/SelectCategoria";
import SelectHora from "./Select/SelectHora";

const options = [
  {
    label: "Si",
    value: "Si",
  },
  {
    label: "No",
    value: "No",
  },
];
const hoy = moment();

const NUEVA_CITA = gql`
  mutation NuevaCita($input: InputCita!) {
    nuevaCita(input: $input)
  }
`;

const Header = () => {
  const [mostrar, setMostrar] = useState(false);
  const [nuevo, setNuevo] = useState(null);
  const [fechaSelec, setFecha] = useState(hoy.toDate());
  const [condicional, setCondicional] = useState(true);
  const [dateStart, setDateStart] = useState(hoy.toDate());

  const categoriaContext = useContext(CategoriaContext);
  const { categoria, obtenerDataCategoria } = categoriaContext;
  const horaContext = useContext(HoraContext);
  const { hora, obtenerDataHora } = horaContext;
  // Modalss
  const [visible, setVisible] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [modalText, setModalText] = useState("Programe su cita");

  // Mutation para un nueva categoria
  const [nuevaCita] = useMutation(NUEVA_CITA);
  const mostrarMenu = () => {
    if (!mostrar) {
      setMostrar(true);
      return;
    }
    setMostrar(false);
  };

  const stageCanvasRef = useRef(null);

  // Modal
  const showModal = (e) => {
    e.preventDefault();
    setVisible(true);
  };

  const handleCancel = () => {
    setVisible(false);
  };

  // Usar formik
  const formik = useFormik({
    initialValues: {
      nombrePac: "",
      apellidoPac: "",
      correo: "",
      numero: "",
    },
    validationSchema: Yup.object({
      nombrePac: Yup.string().required("Nombre obligatorio"),
      apellidoPac: Yup.string().required("Apellido obligatorio"),
      correo: Yup.string().email("El formato del email es incorrecto"),
      numero: Yup.number().typeError("Debe ser un número", NaN),
    }),
    onSubmit: async (valores) => {
      setConfirmLoading(true);
      setVisible(false);
      setConfirmLoading(false);

      try {
        const { nombrePac, apellidoPac, correo, numero } = valores;

        if (!categoria) return null;

        if (!hora || !categoria)
          return toast.error("Por favor, seleccione una hora disponible", {
            closeOnClick: true,
            position: toast.POSITION.BOTTOM_RIGHT,
          });
        const { id, nombre, apellido, horario } = hora;
        let esNuevo;

        if (nuevo === "Si") {
          esNuevo = false;
        } else {
          esNuevo = true;
        }
        const { data } = await nuevaCita({
          variables: {
            input: {
              horaId: id,
              medicoNom: nombre.toUpperCase(),
              medicoApe: apellido.toUpperCase(),
              nuevo: esNuevo,
              atendido: "No",
              nombre: nombrePac.toUpperCase(),
              apellido: apellidoPac.toUpperCase(),
              email: correo.toUpperCase(),
              fechaPuesta: fechaSelec,
              especialidad: categoria.toUpperCase(),
              celular: Number(numero),
              fecha: horario,
            },
          },
        });
        // Limpiar state
        obtenerDataHora(null);
        toast.success(data.nuevaCita, {
          closeOnClick: true,
          position: toast.POSITION.BOTTOM_RIGHT,
        });
      } catch (error) {
        toast.error(error.message, {
          closeOnClick: true,
          position: toast.POSITION.BOTTOM_RIGHT,
        });
      }
    },
  });

  const yesterday = moment(dateStart).subtract(1, "day");

  const validarFecha = (current) => {
    return current.isAfter(yesterday);
  };

  const obtenerFecha = (e) => {
    setFecha(e._d);
  };

  return (
    <header className="font-body">
      <ToastContainer theme="light" />

      <Modal
        visible={visible}
        confirmLoading={confirmLoading}
        bodyStyle={{ color: "#374151" }}
        footer={false}
      >
        <h1 className="text-2xl">{modalText}</h1>

        <Form
          onFinish={formik.handleSubmit}
          name="datos_cliente"
          scrollToFirstError={false}
        >
          <div className="">
            <Form.Item
              name="nuevo"
              label="¿Nuevo paciente?:"
              rules={[
                {
                  required: true,
                  message: "Esto es obligatorio",
                },
              ]}
            >
              <Radio.Group
                type="text"
                id="nuevo"
                options={options}
                onChange={(e) => setNuevo(e.target.value)}
              />
            </Form.Item>
            <Form.Item
              name="nombre"
              label="Nombres:"
              rules={[
                {
                  required: true,
                  message: "Nombre es obligatorio",
                },
              ]}
            >
              <Input
                type="text"
                id="nombrePac"
                placeholder="Ingresar nombres"
                value={formik.values.nombrePac}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </Form.Item>
            <Form.Item
              name="apellido"
              label="Apellidos:"
              rules={[
                {
                  required: true,
                  message: "Apellido es obligatorio",
                },
              ]}
            >
              <Input
                type="text"
                id="apellidoPac"
                placeholder="Ingresar apellido"
                value={formik.values.apellidoPac}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </Form.Item>
            <Form.Item
              name="correo"
              label="Correo"
              rules={[
                {
                  required: true,
                  message: "Correo obligatorio",
                },
              ]}
            >
              <Input
                type="email"
                id="correo"
                placeholder="Ingresar correo"
                value={formik.values.correo}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </Form.Item>
            <Form.Item
              name="numero"
              label="Número de celular:"
              rules={[
                {
                  max: 9,
                  required: true,
                  message: "Número de celular requerido",
                },
              ]}
            >
              <Input
                id="numero"
                prefix="+51"
                placeholder="Número de celular"
                maxLength={9}
                max={9}
                value={formik.values.numero}
                onChange={formik.handleChange}
                style={{
                  width: "100%",
                }}
              />
            </Form.Item>
            <Form.Item name="categoria" label="Tratamiento">
              <SelectCategoria />
            </Form.Item>
            <Form.Item
              name="fecha"
              label="Fecha"
              rules={[
                {
                  required: true,
                  message: "Fecha obligatorio",
                },
              ]}
            >
              <Datetime
                id="fecha"
                dateFormat="DD-MM-YYYY"
                timeFormat={false}
                isValidDate={validarFecha}
                showNow={true}
                closeOnSelect={true}
                closeOnClickOutside={true}
                onChange={obtenerFecha}
              />
            </Form.Item>
            <Form.Item name="hora" label="Hora">
              <SelectHora fecha={fechaSelec} />
            </Form.Item>
          </div>

          {/* <div className="w-full mt-8 flex justify-end items-center space-x-4"> */}
          <button
            type="submit"
            className="px-6 py-1 text-white bg-blueCustom-light rounded-md border border-solid hover:bg-white hover:text-blueCustom hover:border-blueCustom"
          >
            Programar Cita
          </button>
          <button
            type="button"
            onClick={handleCancel}
            className="px-6 py-1 ml-2 text-gray-600 bg-white rounded-md border border-solid border-gray-600 hover:text-blueCustom hover:border-blueCustom"
          >
            Cancelar
          </button>

          {/* </div> */}
        </Form>
      </Modal>
      <div
        className="header flex items-center h-32 text-xl"
        role="navigation"
        ref={stageCanvasRef}
      >
        <div className="header__left">
          <div className="">
            <Link href="/">
              <a className="flex flex-col ">
                <Image
                  src={logo}
                  alt="Odontotrends"
                  width="500"
                  className="object-contain"
                />
              </a>
            </Link>
          </div>
          <button
            onClick={() => mostrarMenu()}
            className="header__left--botton cursor-pointer transition duration-300 ease-in-out hover:shadow-xl hover:bg-blueCustom-dark hover:bg-opacity-50 rounded-lg"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        <div className="header__center bg-greenCustom">
          <div className="bg-blueCustom w-2"></div>
          <div className="header__center--left"></div>
          <div className="header__center--right"></div>
          <div className="bg-greenCustom w-2"></div>
        </div>

        <div className="header__right">
          <Pacientes />
          <Doctores />
          <Nosotros />
          <Link href="/publicacion">
            <a
              href=""
              className="px-2 py-2 outline-none font-medium text-white hover:border-current  transition ease-in-out duration-700 border-t-2 border-transparent hover:text-white"
            >
              Publicaciones
            </a>
          </Link>
          <Link href="/contacto">
            <a
              href=""
              className="px-2 py-2 outline-none font-medium text-white hover:border-current  transition ease-in-out duration-700 border-t-2 border-transparent hover:text-white"
            >
              Contacto
            </a>
          </Link>
          <button
            type="button"
            onClick={showModal}
            className="text-white py-2 hover:border-current transition ease-in-out duration-700 border-t-2 border-transparent hover:text-white"
          >
            Agende su cita
          </button>

          <Search />
        </div>

        {mostrar && (
          <div className="header__responsive bg-blueCustom z-20">
            <Pacientes__mobile />
            <Doctores__mobile />
            <Nosotros__mobile />
            <Link href="/publicaciones">
              <a
                href=""
                className="items mr-2 px-2 py-2 outline-none font-medium text-white hover:border-current  transition ease-in-out duration-700 border-t-2 border-transparent"
              >
                Publicaciones
              </a>
            </Link>
            <Link href="/contacto">
              <a
                href=""
                className="items mr-2 p-2 outline-none font-medium text-white hover:border-current  transition ease-in-out duration-700 border-t-2 border-transparent"
              >
                Contacto
              </a>
            </Link>
            <button
              type="button"
              onClick={showModal}
              className="items mr-2 p-2 outline-none font-medium text-white hover:border-current  transition ease-in-out duration-700 border-t-2 border-transparent"
            >
              Agende su cita
            </button>
            <Search />
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
