#include <condition_variable>
#include <iostream>
#include <mutex>
#include <thread>

bool doors_closed = false;
std::mutex doors_lock;
std::condition_variable doors_bell;

void start_cabin() {
    std::unique_lock<std::mutex> lock(doors_lock);
    doors_bell.wait(lock, [] { return doors_closed; });
    std::cout << "Doors closed, cabin leaves\n";
}

int main() {
    std::thread cabin(start_cabin);
    {
        std::lock_guard<std::mutex> guard(doors_lock);
        doors_closed = true;
    }
    doors_bell.notify_one();
    cabin.join();
    return 0;
}
