#include <algorithm>
#include <condition_variable>
#include <functional>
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

void printer(std::vector<std::string>& done) {
    while (true) {
        std::unique_lock<std::mutex> lock(list_lock);
        bell.wait(lock, [] { return !bookings.empty() || closed; });
        if (bookings.empty()) {
            break;
        }
        done.push_back(bookings.front());
        bookings.pop();
    }
}

int main() {
    std::vector<std::string> first;
    std::vector<std::string> second;
    std::thread a(printer, std::ref(first));
    std::thread b(printer, std::ref(second));
    std::string name;
    while (std::cin >> name) {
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
    bell.notify_all();
    a.join();
    b.join();
    std::vector<std::string> all = first;
    all.insert(all.end(), second.begin(), second.end());
    std::sort(all.begin(), all.end());
    for (const std::string& n : all) {
        std::cout << n << "\n";
    }
    std::cout << "Printed: " << all.size() << "\n";
    return 0;
}
