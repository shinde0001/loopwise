#include <iostream>
#include <thread>

int result = 0;

void check_cables() {
    result = 12;
}

int main() {
    std::thread worker(check_cables);
    std::cout << "Main goes on\n";
    worker.join();
    std::cout << "Cables checked: " << result << "\n";
    return 0;
}
