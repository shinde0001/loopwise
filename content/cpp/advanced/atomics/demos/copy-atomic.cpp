#include <atomic>

int main() {
    std::atomic<int> views{0};
    std::atomic<int> copy = views;
    return 0;
}
