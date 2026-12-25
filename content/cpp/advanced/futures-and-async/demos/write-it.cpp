#include <future>
#include <iostream>

int count_valley() {
    return 120;
}

int count_summit() {
    return 75;
}

int main() {
    std::future<int> valley = std::async(std::launch::async, count_valley);
    std::future<int> summit = std::async(std::launch::async, count_summit);
    std::cout << "People on the mountain: " << valley.get() + summit.get() << "\n";
    return 0;
}
