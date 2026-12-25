#include <condition_variable>
#include <iostream>
#include <mutex>
#include <thread>

bool ready = false;
int cabin = 0;
std::mutex ready_lock;
std::condition_variable ready_bell;

void driver() {
    std::unique_lock<std::mutex> lock(ready_lock);
    ready_bell.wait(lock, [] { return ready; });
    std::cout << "Driver takes cabin " << cabin << "\n";
}

int main() {
    std::thread t(driver);
    {
        std::lock_guard<std::mutex> guard(ready_lock);
        cabin = 7;
        ready = true;
    }
    ready_bell.notify_one();
    t.join();
    std::cout << "Done\n";
    return 0;
}
