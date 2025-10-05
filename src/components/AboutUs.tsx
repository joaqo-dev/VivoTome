'use client';

import React from "react";
import Image from "next/image";

export function AboutUs() {
  return (
    <section
      id="nosotros"
      className="py-20 px-4 md:px-8 lg:px-24 bg-gradient-to-r from-background via-card/30 to-background"
    >
      <div className="container mx-auto space-y-12">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Sobre Nosotros
          </h2>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              **VivoTomé** es un proyecto personal, una guía turística digital
              creada con el amor por nuestra comuna. Mi objetivo es compartir la
              riqueza de sus paisajes, la calidez de su gente y la magia de sus
              rincones, desde sus playas hasta sus senderos ocultos.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              A través de este portal, quiero ofrecer una ventana a los tesoros
              de Tomé. La información aquí contenida, desde lugares de interés
              hasta la galería artística, ha sido recopilada con el fin de
              destacar lo mejor que nuestra comuna tiene para ofrecer, todo en
              un solo lugar.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              ¡Esperamos que disfrutes de este viaje digital y te animes a
              explorar Tomé en persona!
            </p>
          </div>
          <div className="md:w-1/2">
            <Image
              src="https://media.cnn.com/api/v1/images/stellar/prod/cnne-212344-monkey-selfie.jpeg?c=16x9&q=h_833,w_1480,c_fill"
              alt="Persona creando una guía de viaje"
              width={600}
              height={400}
              className="rounded-lg shadow-xl w-full h-auto object-cover border border-border/50"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
