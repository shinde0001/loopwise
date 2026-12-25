#include <condition_variable>
#include <iostream>
#include <mutex>
#include <queue>
#include <thread>

std::queue<int> bookings;
bool closed = false;
std::mutex list_lock;
std::condition_variable bell;

void printer() {
    while (true) {
        std::unique_lock<std::mutex> lock(list_lock);
        bell.wait(lock, [] { return !bookings.empty() || closed; });
        if (bookings.empty()) {
            break;
        }
        int number = bookings.front();
        bookings.pop();
        lock.unlock();
        std::cout << "Ticket for booking " << number << "\n";
    }
    std::cout << "Printer stops\n";
}

int main() {
    std::thread t(printer);
    for (int number = 1; number <= 3; number++) {
        {
            std::lock_guard<std::mutex> guard(list_lock);
            bookings.push(number);
        }
        bell.notify_one();
    }
    {
        std::lock_guard<std::mutex> guard(list_lock);
        closed = true;
    }
    bell.notify_one();
    t.join();
    return 0;
}
