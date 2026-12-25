#include <mutex>

struct Box {
    int tickets = 0;
    std::mutex lock;
};

int main() {
    Box a;
    Box b = a;
    return 0;
}
