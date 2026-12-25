#include <future>
#include <iostream>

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
    std::future<int> base = std::async(std::launch::async, base_price, trip);
    std::future<int> extra = std::async(std::launch::async, weather_extra, trip);
    std::future<int> off = std::async(std::launch::async, discount, trip);
    int price = base.get() + extra.get() - off.get();
    std::cout << "Trip " << trip << ": " << price << "\n";
    return 0;
}
