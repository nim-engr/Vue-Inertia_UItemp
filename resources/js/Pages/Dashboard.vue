<script setup>
import HopeLayout from '@/Layouts/HopeLayout.vue';
</script>

<template>
    <HopeLayout>
        <div class="container-fluid content-inner mt-n5 py-0">
            <div class="row">
                <div class="col-md-12 col-lg-12">
                    <div class="row row-cols-1">
                        <div class="overflow-hidden d-slider1">
                            <ul class="p-0 m-0 mb-2 swiper-wrapper list-inline">
                                <li class="swiper-slide card card-slide" data-aos="fade-up" data-aos-delay="700">
                                    <div class="card-body">
                                        <div class="progress-widget">
                                            <div
                                                id="circle-progress-01"
                                                class="text-center circle-progress-01 circle-progress circle-progress-primary"
                                                data-min-value="0"
                                                data-max-value="100"
                                                data-value="90"
                                                data-type="percent"
                                            >
                                                <svg class="card-slie-arrow icon-24" width="24" viewBox="0 0 24 24">
                                                    <path fill="currentColor" d="M5,17.59L15.59,7H9V5H19V15H17V8.41L6.41,19L5,17.59Z" />
                                                </svg>
                                            </div>

                                            <div class="progress-detail">
                                                <p class="mb-2">Total Users</p>
                                                <h4 class="counter">560</h4>
                                            </div>
                                        </div>
                                    </div>
                                </li>

                                <li class="swiper-slide card card-slide" data-aos="fade-up" data-aos-delay="800">
                                    <div class="card-body">
                                        <div class="progress-widget">
                                            <div
                                                id="circle-progress-02"
                                                class="text-center circle-progress-01 circle-progress circle-progress-info"
                                                data-min-value="0"
                                                data-max-value="100"
                                                data-value="80"
                                                data-type="percent"
                                            >
                                                <svg class="card-slie-arrow icon-24" width="24" viewBox="0 0 24 24">
                                                    <path fill="currentColor" d="M19,6.41L17.59,5L7,15.59V9H5V19H15V17H8.41L19,6.41Z" />
                                                </svg>
                                            </div>

                                            <div class="progress-detail">
                                                <p class="mb-2">Active Records</p>
                                                <h4 class="counter">185</h4>
                                            </div>
                                        </div>
                                    </div>
                                </li>

                                <li class="swiper-slide card card-slide" data-aos="fade-up" data-aos-delay="900">
                                    <div class="card-body">
                                        <div class="progress-widget">
                                            <div
                                                id="circle-progress-03"
                                                class="text-center circle-progress-01 circle-progress circle-progress-primary"
                                                data-min-value="0"
                                                data-max-value="100"
                                                data-value="70"
                                                data-type="percent"
                                            >
                                                <svg class="card-slie-arrow icon-24" width="24" viewBox="0 0 24 24">
                                                    <path fill="currentColor" d="M19,6.41L17.59,5L7,15.59V9H5V19H15V17H8.41L19,6.41Z" />
                                                </svg>
                                            </div>

                                            <div class="progress-detail">
                                                <p class="mb-2">Pending Tasks</p>
                                                <h4 class="counter">37</h4>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            </ul>

                            <div class="swiper-button swiper-button-next"></div>
                            <div class="swiper-button swiper-button-prev"></div>
                        </div>
                    </div>
                </div>

                <div class="col-md-12 col-lg-8">
                    <div class="row">
                        <div class="col-md-12">
                            <div class="card" data-aos="fade-up" data-aos-delay="800">
                                <div class="flex-wrap card-header d-flex justify-content-between align-items-center">
                                    <div class="header-title">
                                        <h4 class="card-title">Dashboard Overview</h4>
                                        <p class="mb-0">System activity summary</p>
                                    </div>

                                    <div class="dropdown">
                                        <a href="#" class="text-gray dropdown-toggle" data-bs-toggle="dropdown">
                                            This Week
                                        </a>
                                        <ul class="dropdown-menu dropdown-menu-end">
                                            <li><a class="dropdown-item" href="#">This Week</a></li>
                                            <li><a class="dropdown-item" href="#">This Month</a></li>
                                            <li><a class="dropdown-item" href="#">This Year</a></li>
                                        </ul>
                                    </div>
                                </div>

                                <div class="card-body">
                                    <div id="d-main" class="d-main"></div>
                                </div>
                            </div>
                        </div>

                        <div class="col-md-12 col-lg-12">
                            <div class="overflow-hidden card" data-aos="fade-up" data-aos-delay="600">
                                <div class="flex-wrap card-header d-flex justify-content-between">
                                    <div class="header-title">
                                        <h4 class="mb-2 card-title">Recent Records</h4>
                                        <p class="mb-0">Sample table using Hope UI Bootstrap styling</p>
                                    </div>
                                </div>

                                <div class="p-0 card-body">
                                    <div class="mt-4 table-responsive">
                                        <table class="table mb-0 table-striped" role="grid">
                                            <thead>
                                                <tr>
                                                    <th>Name</th>
                                                    <th>Role</th>
                                                    <th>Status</th>
                                                    <th>Completion</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                <tr>
                                                    <td>
                                                        <div class="d-flex align-items-center">
                                                            <img class="rounded bg-soft-primary img-fluid avatar-40 me-3" src="/assets/images/shapes/01.png" alt="profile">
                                                            <h6>Juan Dela Cruz</h6>
                                                        </div>
                                                    </td>
                                                    <td>Administrator</td>
                                                    <td>
                                                        <span class="badge bg-success">Active</span>
                                                    </td>
                                                    <td>
                                                        <div class="mb-2 d-flex align-items-center">
                                                            <h6>80%</h6>
                                                        </div>
                                                        <div class="shadow-none progress bg-soft-primary w-100" style="height: 4px">
                                                            <div class="progress-bar bg-primary" style="width: 80%"></div>
                                                        </div>
                                                    </td>
                                                </tr>

                                                <tr>
                                                    <td>
                                                        <div class="d-flex align-items-center">
                                                            <img class="rounded bg-soft-primary img-fluid avatar-40 me-3" src="/assets/images/shapes/02.png" alt="profile">
                                                            <h6>Maria Santos</h6>
                                                        </div>
                                                    </td>
                                                    <td>Staff</td>
                                                    <td>
                                                        <span class="badge bg-warning">Pending</span>
                                                    </td>
                                                    <td>
                                                        <div class="mb-2 d-flex align-items-center">
                                                            <h6>45%</h6>
                                                        </div>
                                                        <div class="shadow-none progress bg-soft-warning w-100" style="height: 4px">
                                                            <div class="progress-bar bg-warning" style="width: 45%"></div>
                                                        </div>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-md-12 col-lg-4">
                    <div class="card" data-aos="fade-up" data-aos-delay="600">
                        <div class="flex-wrap card-header d-flex justify-content-between">
                            <div class="header-title">
                                <h4 class="mb-2 card-title">Activity Overview</h4>
                                <p class="mb-0">16% this month</p>
                            </div>
                        </div>

                        <div class="card-body">
                            <div class="mb-2 d-flex profile-media align-items-top">
                                <div class="mt-1 profile-dots-pills border-primary"></div>
                                <div class="ms-4">
                                    <h6 class="mb-1">New user added</h6>
                                    <span class="mb-0">Today</span>
                                </div>
                            </div>

                            <div class="mb-2 d-flex profile-media align-items-top">
                                <div class="mt-1 profile-dots-pills border-primary"></div>
                                <div class="ms-4">
                                    <h6 class="mb-1">Dashboard updated</h6>
                                    <span class="mb-0">This week</span>
                                </div>
                            </div>

                            <div class="mb-1 d-flex profile-media align-items-top">
                                <div class="mt-1 profile-dots-pills border-primary"></div>
                                <div class="ms-4">
                                    <h6 class="mb-1">System check completed</h6>
                                    <span class="mb-0">This month</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </HopeLayout>
</template>