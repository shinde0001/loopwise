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
    // Take bookings until the list is empty and closed.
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
