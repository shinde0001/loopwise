#include <future>
#include <iostream>
#include <stdexcept>

int weather(int lift) {
    if (lift == 3) {
        throw std::runtime_error("no sensor on lift 3");
    }
    return 10 + lift;
}

int main() {
    std::future<int> good = std::async(std::launch::async, weather, 2);
    std::future<int> bad = std::async(std::launch::async, weather, 3);
    std::cout << "Lift 2: " << good.get() << "\n";
    try {
        int value = bad.get();
        std::cout << "Lift 3: " << value << "\n";
    } catch (const std::runtime_error& e) {
        std::cout << "Lift 3 failed: " << e.what() << "\n";
    }
    return 0;
}
