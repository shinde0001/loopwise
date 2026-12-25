#include <chrono>
#include <iostream>
#include <mutex>
#include <queue>
#include <thread>

std::queue<int> bookings;
std::mutex list_lock;
long questions = 0;

void printer() {
    int printed = 0;
    while (printed < 3) {
        std::lock_guard<std::mutex> guard(list_lock);
        questions++;
        if (!bookings.empty()) {
            bookings.pop();
            printed++;
        }
    }
}

int main() {
    std::thread t(printer);
    for (int number = 1; number <= 3; number++) {
        std::this_thread::sleep_for(std::chrono::milliseconds(20));
        std::lock_guard<std::mutex> guard(list_lock);
        bookings.push(number);
    }
    t.join();
    std::cout << "3 tickets printed\n";
    std::cout << "The printer asked " << questions << " times\n";
    return 0;
}
