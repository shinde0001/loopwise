#include <iostream>
#include <list>

int main() {
    std::list<int> line;
    int ticket = 0;
    while (std::cin >> ticket) {
        line.push_back(ticket);
    }
    bool print = true;
    for (auto it = line.begin(); it != line.end(); ++it) {
        if (print) {
            std::cout << *it << "\n";
        }
        print = !print;
    }
    return 0;
}
