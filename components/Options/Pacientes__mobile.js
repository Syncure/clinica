import React, { Fragment } from "react";
import Link from "next/link";
import { Menu, Transition } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/solid";

import itemsPatient from "../../db/PacienteData";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

const Pacientes__mobile = () => {
  return (
    <Menu as="div" className="relative inline-block text-left mr-2">
      <div>
        <Menu.Button className="inline-flex justify-center w-full outline-none px-2 py-2  text-lg font-medium text-white transition duration-700 ease-in-out hover:bg-blueCustom-dark hover:bg-opacity-40 rounded-xl">
          Pacientes
          <ChevronDownIcon className="-mr-1 ml-2 h-5 w-5" aria-hidden="true" />
        </Menu.Button>
      </div>

      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items as="div" className="z-50 origin-top-right  bg-blueCustom left-0 text-center mt-2 w-full sm:rounded-md sm:shadow-lg  sm:ring-1 ring-black ring-opacity-5 focus:outline-none">
          <div className="py-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
            {itemsPatient.map((item) => (
              <Menu.Item key={item.id}>
                {({ active }) => (
                  <Link href={`/${item.pid}`}>
                    <a
                      className={classNames(
                        active
                          ? "bg-gray-100 text-gray-400"
                          : "text-white sm:text-left text-center",
                        "hover:bg-gray-300 sm:hover:bg-blueCustom-light",
                        "border-t sm:border-none ",
                        "hover:text-white",
                        "block px-4 py-2 text-base"
                      )}
                    >
                      {item.label}
                    </a>
                  </Link>
                )}
              </Menu.Item>
            ))}
          </div>
        </Menu.Items>
      </Transition>
    </Menu>
  );
};

export default Pacientes__mobile;