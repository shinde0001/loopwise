#include <condition_variable>
#include <iostream>
#include <mutex>
#include <queue>
#include <string>
#include <thread>
#include <vector>

std::queue<std::string> bookings;
bool closed = false;
std::mutex list_lock;
std::condition_variable bell;

void printer() {
    int printed = 0;
    while (true) {
        std::unique_lock<std::mutex> lock(list_lock);
        bell.wait(lock, [] { return !bookings.empty() || closed; });
        if (bookings.empty()) {
            break;
        }
        std::string name = bookings.front();
        bookings.pop();
        lock.unlock();
        printed++;
        std::cout << "Ticket " << printed << ": " << name << "\n";
    }
    std::cout << "Printed: " << printed << "\n";
}

void website(std::vector<std::string> names) {
    for (const std::string& name : names) {
        {
            std::lock_guard<std::mutex> guard(list_lock);
            bookings.push(name);
        }
        bell.notify_one();
    }
    {
        std::lock_guard<std::mutex> guard(list_lock);
        closed = true;
    }
    bell.notify_one();
}

int main() {
    std::vector<std::string> names;
    std::string name;
    while (std::cin >> name) {
        names.push_back(name);
    }
    std::thread p(printer);
    std::thread w(website, names);
    w.join();
    p.join();
    return 0;
}
