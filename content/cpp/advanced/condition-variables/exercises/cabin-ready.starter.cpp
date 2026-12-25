#include <condition_variable>
#include <iostream>
#include <mutex>
#include <thread>

bool ready = false;
int cabin = 0;
std::mutex ready_lock;
std::condition_variable ready_bell;

void driver() {
    // Wait until ready is true, then print which cabin the driver takes.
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
