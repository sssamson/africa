"use client"

import { basePath } from '@/next.config';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react'
import { Card, Col, Row } from 'react-bootstrap';
import Seo from '@/shared/layouts-components/seo/seo';
import Image from 'next/image';
import ParticleCard from '@/shared/data/authentication/particles';

const Home = () => {
  const router = useRouter();

  useEffect(() => {
    const body = document.body
    body.classList.add("authentication-background");
    return () => {
      body.classList.remove("authentication-background");
    };
  }, []);

  const handleEnterApp = () => {
    router.push("/dashboards/sales");
  };

  return (
    <html>
      <body className=''>
        <Seo title={"Home"} />
        <div className="authentication-basic-background">
          <Image fill src={`${process.env.NODE_ENV === 'production' ? basePath : ''}/assets/images/media/backgrounds/9.png`} alt="" />
        </div>
        <ParticleCard />
        <div className="container">
          <Row className="justify-content-center align-items-center authentication authentication-basic h-100">
            <Col xxl={4} xl={5} lg={6} md={6} sm={8} className="col-12">
              <Card className="custom-card border-0 my-4">
                <Card.Body className="p-sm-5 text-center">
                  <div className="mb-4">
                    <Link scroll={false} href="/dashboards/sales">
                      <Image fill src={`${process.env.NODE_ENV === 'production' ? basePath : ''}/assets/images/brand-logos/toggle-logo.png`} alt="logo" className="desktop-dark" />
                    </Link>
                  </div>
                  <div className="mb-4">
                    <h4 className="mb-3 fw-semibold">Welcome!</h4>
                    <p className="mb-4 text-muted fw-normal">Click below to enter the application</p>
                  </div>
                  <div className="d-grid mt-4">
                    <button onClick={handleEnterApp} className="btn btn-primary btn-lg">
                      <i className="ri-dashboard-line me-2"></i> Enter Dashboard
                    </button>
                  </div>
                  <div className="text-center mt-4">
                    <Link scroll={false} href="/dashboards/sales" className="text-primary fw-medium">
                      Go to Sales Dashboard →
                    </Link>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </div>
      </body>
    </html>
  )
}

export default Home;
