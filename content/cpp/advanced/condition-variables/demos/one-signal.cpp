#include <condition_variable>
#include <iostream>
#include <mutex>
#include <thread>

bool ready = false;
int cabin = 0;
std::mutex lock_of_ready;
std::condition_variable bell;

void driver() {
    std::unique_lock<std::mutex> lock(lock_of_ready);
    bell.wait(lock, [] { return ready; });
    std::cout << "Driver takes cabin " << cabin << "\n";
}

int main() {
    std::thread t(driver);
    {
        std::lock_guard<std::mutex> guard(lock_of_ready);
        cabin = 4;
        ready = true;
    }
    bell.notify_one();
    t.join();
    return 0;
}
