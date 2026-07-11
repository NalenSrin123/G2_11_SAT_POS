<template>
        <div class="min-h-screen bg-slate-50 flex justify-center items-start">
            <div class="w-full max-w-5xl bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                    <div>
                        <h1 class="text-2xl font-bold text-slate-900 tracking-tight">Customer Directory</h1>
                        <p class="text-sm text-slate-500 mt-1">Manage, audit, and oversee all active customers within
                            the workspace.</p>
                    </div>
                    <div class="flex items-center gap-3">
                        <button
                            class="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors shadow-sm">
                            <DownloadIcon class="w-4 h-4" />
                            Export CSV
                        </button>
                        <button
                            class="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
                            <UserPlusIcon class="w-4 h-4" />
                            Add New Customer
                        </button>
                    </div>
                </div>

                <!-- Search Bar -->
                <div
                    class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-4 mb-4">
                    <div class="flex flex-wrap items-center gap-3 w-full">
                        <div class="relative flex-1 min-w-[200px]">
                            <SearchIcon
                                class="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input v-model="searchQuery" @input="handleSearch" type="text"
                                placeholder="Search by name, email, or phone..."
                                class="pl-9 pr-4 py-2 w-full text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                        </div>
                        <button v-if="searchQuery" @click="clearSearch"
                            class="text-sm text-slate-500 hover:text-slate-700 whitespace-nowrap">
                            Clear
                        </button>
                        <div class="flex bg-slate-100/80 p-1 rounded-lg ml-auto">
                            <button v-for="tab in ['All Customers', 'Active', 'Inactive']" :key="tab"
                                @click="currentTab = tab" :class="[
                                    'px-4 py-1.5 text-sm font-medium rounded-md transition-all',
                                    currentTab === tab
                                        ? 'bg-white text-blue-700 shadow-sm'
                                        : 'text-slate-600 hover:text-slate-900'
                                ]">
                                {{ tab }}
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Loading State -->
                <div v-if="loading" class="flex justify-center items-center py-12">
                    <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <span class="ml-3 text-slate-600">Loading customers...</span>
                </div>

                <!-- Error State -->
                <div v-else-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                    <p class="font-medium">Error loading customers</p>
                    <p class="text-sm">{{ error }}</p>
                    <button @click="fetchCustomers"
                        class="mt-2 text-sm text-red-700 hover:text-red-900 font-medium underline">
                        Retry
                    </button>
                </div>

                <!-- Empty State -->
                <div v-else-if="filteredCustomers.length === 0" class="text-center py-12">
                    <div class="text-slate-400 mb-3">
                        <UsersIcon class="w-12 h-12 mx-auto" />
                    </div>
                    <h3 class="text-lg font-semibold text-slate-700">No customers found</h3>
                    <p class="text-sm text-slate-500 mt-1">
                        {{ searchQuery ? 'Try adjusting your search terms' : 'Start by adding your first customer' }}
                    </p>
                </div>

                <!-- Table -->
                <div v-else class="overflow-x-auto">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr
                                class="border-b border-slate-100 text-xs font-semibold text-slate-400 tracking-wider uppercase bg-slate-50/50">
                                <th class="p-4 w-12">
                                    <input type="checkbox"
                                        class="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4" />
                                </th>
                                <th class="p-4">Customer</th>
                                <th class="p-4">Email</th>
                                <th class="p-4">Phone</th>
                                <th class="p-4">Joined Date</th>
                                <th class="p-4">Status</th>
                                <th class="p-4 w-12"></th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100 text-sm">
                            <tr v-for="customer in paginatedCustomers" :key="customer.id || customer._id || customer.email"
                                class="hover:bg-slate-50/50 transition-colors">
                                <td class="p-4">
                                    <input type="checkbox"
                                        class="rounded border-slate-300 text-blue-600 focus:ring-blue-500 w-4 h-4" />
                                </td>
                                <td class="p-4">
                                    <div class="flex items-center gap-3">
                                        <div
                                            class="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold text-sm">
                                            {{ getInitials(customer.name) }}
                                        </div>
                                        <div>
                                            <div class="font-semibold text-slate-800">{{ customer.name || 'N/A' }}</div>
                                        </div>
                                    </div>
                                </td>
                                <td class="p-4 text-slate-600">
                                    {{ customer.email || 'N/A' }}
                                </td>
                                <td class="p-4 text-slate-600">
                                    {{ customer.phone || 'N/A' }}
                                </td>
                                <td class="p-4 text-slate-500">
                                    {{ formatDate(customer.createdAt) || formatDate(customer.dateJoined) || 'N/A' }}
                                </td>
                                <td class="p-4">
                                    <span :class="[
                                        'px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide inline-block',
                                        getStatusStyle(customer.status)
                                    ]">
                                        {{ customer.status || 'Active' }}
                                    </span>
                                </td>
                                <td class="p-4 text-right">
                                    <button
                                        class="text-slate-400 hover:text-slate-600 p-1 rounded-md transition-colors">
                                        <MoreVerticalIcon class="w-5 h-5" />
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Pagination -->
                <div v-if="filteredCustomers.length > 0"
                    class="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 pt-4 border-t border-slate-100">
                    <p class="text-sm text-slate-500">
                        Showing <span class="font-medium text-slate-700">{{ (currentPage - 1) * itemsPerPage + 1
                            }}</span>
                        to <span class="font-medium text-slate-700">{{ Math.min(currentPage * itemsPerPage,
                            filteredCustomers.length) }}</span>
                        of <span class="font-medium text-slate-700">{{ filteredCustomers.length }}</span> customers
                    </p>

                    <div class="flex items-center gap-1.5">
                        <button @click="currentPage = Math.max(1, currentPage - 1)" :disabled="currentPage === 1"
                            :class="[
                                'p-2 border border-slate-200 rounded-lg transition-colors',
                                currentPage === 1
                                    ? 'text-slate-400 bg-slate-50 cursor-not-allowed'
                                    : 'text-slate-600 hover:bg-slate-50'
                            ]">
                            <ChevronLeftIcon class="w-4 h-4" />
                        </button>

                        <button v-for="page in visiblePages" :key="page" @click="currentPage = page" :class="[
                            'px-3.5 py-1.5 text-sm font-medium rounded-lg transition-colors',
                            currentPage === page
                                ? 'bg-blue-600 text-white shadow-sm'
                                : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
                        ]">
                            {{ page }}
                        </button>

                        <button @click="currentPage = Math.min(totalPages, currentPage + 1)"
                            :disabled="currentPage === totalPages" :class="[
                                'p-2 border border-slate-200 rounded-lg transition-colors',
                                currentPage === totalPages
                                    ? 'text-slate-400 bg-slate-50 cursor-not-allowed'
                                    : 'text-slate-600 hover:bg-slate-50'
                            ]">
                            <ChevronRightIcon class="w-4 h-4" />
                        </button>
                    </div>
                </div>

            </div>
        </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, onBeforeUnmount } from 'vue'
import api from '@/services/api.js'
import New_Dashboard from './New_Dashboard.vue'

// State
const currentTab = ref('All Customers')
const searchQuery = ref('')
const customers = ref([])
const loading = ref(false)
const error = ref(null)
const currentPage = ref(1)
const itemsPerPage = ref(10)
let searchTimeout = null

// Status styles
const statusStyles = {
    Active: 'bg-emerald-50 text-emerald-600 border border-emerald-100',
    Inactive: 'bg-rose-50 text-rose-600 border border-rose-100',
    Pending: 'bg-amber-50 text-amber-600 border border-amber-100',
    Suspended: 'bg-red-50 text-red-600 border border-red-100'
}

// Helper functions
const getInitials = (name) => {
    if (!name) return '?';
    return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
};

const formatDate = (dateString) => {
    if (!dateString) return null;
    try {
        const date = new Date(dateString);
        // Check if date is valid
        if (isNaN(date.getTime())) return dateString;
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    } catch {
        return dateString;
    }
};

const getStatusStyle = (status) => {
    if (!status) return statusStyles.Active;
    return statusStyles[status] || statusStyles.Active;
};

// API functions
const fetchCustomers = async () => {
    loading.value = true;
    error.value = null;

    try {
        const response = await api.get('/customers');

        console.log(response.data);

        if (response.data.success) {
            customers.value = response.data.data || [];
        } else {
            customers.value = [];
        }
    } catch (err) {
        console.error('Error fetching customers:', err);

        error.value =
            err.response?.data?.message ||
            err.message ||
            'Failed to fetch customers';

        customers.value = [];
    } finally {
        loading.value = false;
    }
};

const searchCustomers = async () => {
    if (!searchQuery.value.trim()) {
        return fetchCustomers();
    }

    loading.value = true;
    error.value = null;

    try {
        const response = await api.get('/customers', {
            params: {
                search: searchQuery.value.trim()
            }
        });





        if (response.data.success) {
            customers.value = response.data.data || [];
        } else {
            customers.value = [];
        }
    } catch (err) {
        console.error('Error searching customers:', err);

        error.value =
            err.response?.data?.message ||
            err.message ||
            'Search failed';
        customers.value = [];
    } finally {
        loading.value = false;
    }
};

// Event handlers
const handleSearch = () => {
    currentPage.value = 1;
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        if (searchQuery.value && searchQuery.value.trim()) {
            searchCustomers();
        } else {
            fetchCustomers();
        }
    }, 500);
};

const clearSearch = () => {
    searchQuery.value = '';
    currentPage.value = 1;
    fetchCustomers();
};

// Computed properties
const filteredCustomers = computed(() => {
    if (!customers.value || customers.value.length === 0) return [];

    if (currentTab.value === 'All Customers') return customers.value;
    if (currentTab.value === 'Active') {
        return customers.value.filter(c => c.status === 'Active' || !c.status);
    }
    if (currentTab.value === 'Inactive') {
        return customers.value.filter(c => c.status === 'Inactive');
    }
    return customers.value;
});

const totalPages = computed(() => {
    return Math.ceil(filteredCustomers.value.length / itemsPerPage.value) || 1;
});

const paginatedCustomers = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage.value;
    const end = start + itemsPerPage.value;
    return filteredCustomers.value.slice(start, end);
});

const visiblePages = computed(() => {
    const total = totalPages.value;
    const current = currentPage.value;
    const delta = 2;
    const range = [];

    // Ensure current page is within bounds
    if (current > total) {
        currentPage.value = total;
    }

    for (let i = Math.max(1, current - delta); i <= Math.min(total, current + delta); i++) {
        range.push(i);
    }

    return range;
});

// Watchers
watch(currentTab, () => {
    currentPage.value = 1;
});

// Lifecycle hooks
onMounted(() => {
    fetchCustomers();
});

onBeforeUnmount(() => {
    // Clean up timeout to prevent memory leaks
    if (searchTimeout) {
        clearTimeout(searchTimeout);
    }
});
</script>

<style scoped>
/* You can add loading styles here if needed */
</style>