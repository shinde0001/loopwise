#include <iostream>
#include <thread>

int base_price(int trip) {
    return 20 + trip * 5;
}

int weather_extra(int trip) {
    return trip % 2 == 0 ? 3 : 0;
}

int discount(int trip) {
    return trip > 2 ? 4 : 0;
}

int main() {
    int trip = 4;
    int base = 0;
    int extra = 0;
    int off = 0;
    std::thread a([&base, trip] { base = base_price(trip); });
    std::thread b([&extra, trip] { extra = weather_extra(trip); });
    std::thread c([&off, trip] { off = discount(trip); });
    a.join();
    b.join();
    c.join();
    std::cout << "Trip " << trip << ": " << base + extra - off << "\n";
    return 0;
}
