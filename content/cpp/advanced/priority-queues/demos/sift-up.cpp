#include <iostream>
#include <utility>
#include <vector>

void show(const std::vector<int>& heap) {
    for (int x : heap) {
        std::cout << x << " ";
    }
    std::cout << "\n";
}

int main() {
    std::vector<int> heap = {8, 5, 7, 1, 3};
    show(heap);
    heap.push_back(9);
    std::size_t i = heap.size() - 1;
    int swaps = 0;
    while (i > 0 && heap[(i - 1) / 2] < heap[i]) {
        std::swap(heap[(i - 1) / 2], heap[i]);
        i = (i - 1) / 2;
        ++swaps;
    }
    show(heap);
    std::cout << "Swaps: " << swaps << "\n";
    return 0;
}
