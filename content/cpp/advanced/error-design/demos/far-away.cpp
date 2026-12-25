#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>

std::vector<std::string> store;

void write_to_store(const std::string& name) {
    if (store.size() >= 2) {
        throw std::runtime_error("the store is full");
    }
    store.push_back(name);
}

void save_booking(const std::string& name) {
    write_to_store(name);
}

void handle(const std::string& name) {
    save_booking(name);
    std::cout << "Booked: " << name << "\n";
}

int main() {
    for (std::string name : {"Ana", "Ben", "Chen"}) {
        try {
            handle(name);
        } catch (const std::runtime_error& e) {
            std::cout << "Booking failed for " << name << ": " << e.what() << "\n";
        }
    }
    return 0;
}
