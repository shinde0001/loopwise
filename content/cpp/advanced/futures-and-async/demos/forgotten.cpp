#include <future>
#include <iostream>

int check_cables() {
    return 0;
}

int main() {
    std::async(std::launch::async, check_cables);
    std::cout << "Started the check\n";
    return 0;
}
