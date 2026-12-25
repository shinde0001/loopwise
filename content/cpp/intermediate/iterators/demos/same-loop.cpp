#include <deque>
#include <iostream>
#include <list>
#include <vector>

int main() {
    std::vector<int> v = {1, 2, 3};
    std::deque<int> d = {4, 5, 6};
    std::list<int> l = {7, 8, 9};
    for (auto it = v.begin(); it != v.end(); ++it) {
        std::cout << *it << " ";
    }
    for (auto it = d.begin(); it != d.end(); ++it) {
        std::cout << *it << " ";
    }
    for (auto it = l.begin(); it != l.end(); ++it) {
        std::cout << *it << " ";
    }
    std::cout << "\n";
    return 0;
}
