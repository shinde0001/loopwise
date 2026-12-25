#include <deque>
#include <iostream>

int main() {
    std::deque<int> line;
    for (int ticket = 1; ticket <= 20000; ticket++) {
        line.push_back(ticket);
    }
    int boarded = 0;
    while (!line.empty()) {
        line.pop_front();
        boarded++;
    }
    std::cout << boarded << " guests boarded\n";
    return 0;
}
