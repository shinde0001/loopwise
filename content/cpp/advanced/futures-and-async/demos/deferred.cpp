#include <future>
#include <iostream>
#include <thread>

std::thread::id where() {
    return std::this_thread::get_id();
}

int main() {
    std::future<std::thread::id> later = std::async(std::launch::deferred, where);
    std::future<std::thread::id> now = std::async(std::launch::async, where);
    std::thread::id mine = std::this_thread::get_id();
    std::cout << "deferred ran in main: " << (later.get() == mine ? "yes" : "no") << "\n";
    std::cout << "async ran in main: " << (now.get() == mine ? "yes" : "no") << "\n";
    return 0;
}
