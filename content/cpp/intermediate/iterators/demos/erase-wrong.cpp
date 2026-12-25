#include <iostream>
#include <list>

int main() {
    std::list<int> tickets = {101, 0, 102};
    for (auto it = tickets.begin(); it != tickets.end(); ++it) {
        if (*it == 0) {
            tickets.erase(it);
        }
    }
    std::cout << tickets.size() << "\n";
    return 0;
}
