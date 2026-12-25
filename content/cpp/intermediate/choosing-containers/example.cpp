#include <deque>
#include <iostream>

int main() {
    std::deque<int> line = {101, 102, 103};
    line.push_back(104);
    line.push_front(100);
    std::cout << "First: " << line.front() << ", last: " << line.back() << "\n";
    line.pop_front();
    line.pop_front();
    std::cout << "Next to board: " << line[0] << "\n";
    std::cout << "Waiting: " << line.size() << "\n";
    return 0;
}
