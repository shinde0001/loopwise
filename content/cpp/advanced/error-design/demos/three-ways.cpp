#include <iostream>
#include <stdexcept>
#include <string>

int seats_of(int cabin) {
    if (cabin < 1 || cabin > 10) {
        return -1;
    }
    return 8;
}

bool read_seats(const std::string& text, int& seats) {
    if (text.empty()) {
        return false;
    }
    seats = std::stoi(text);
    return true;
}

int price(int trip) {
    if (trip < 0) {
        throw std::invalid_argument("no such trip");
    }
    return 20 + trip * 5;
}

int main() {
    int free_seats = seats_of(12) - 3;
    std::cout << "Free seats in cabin 12: " << free_seats << "\n";
    int wanted = 0;
    read_seats("", wanted);
    std::cout << "Wanted: " << wanted << "\n";
    std::cout << "Price: " << price(-1) << "\n";
    return 0;
}
