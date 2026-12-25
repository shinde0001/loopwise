#include <condition_variable>
#include <iostream>
#include <mutex>
#include <thread>
#include <vector>

bool open = false;
int waiting = 0;
std::mutex gate_lock;
std::condition_variable gate_bell;

void guest() {
    std::unique_lock<std::mutex> lock(gate_lock);
    waiting++;
    gate_bell.wait(lock, [] { return open; });
    waiting--;
}

int main() {
    std::vector<std::thread> guests;
    for (int i = 0; i < 5; i++) {
        guests.push_back(std::thread(guest));
    }
    {
        std::lock_guard<std::mutex> guard(gate_lock);
        open = true;
    }
    gate_bell.notify_all();
    for (std::thread& t : guests) {
        t.join();
    }
    std::cout << "Still waiting: " << waiting << "\n";
    return 0;
}
