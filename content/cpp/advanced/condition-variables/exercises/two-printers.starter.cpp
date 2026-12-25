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
    // Take bookings until the list is empty and closed. Put each name into done.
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
    std::cout << "Printed: 0\n";
    return 0;
}
