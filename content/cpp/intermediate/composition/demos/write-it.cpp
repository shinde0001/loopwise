#include <iostream>
#include <string>

class Door {
public:
    void open() { open_ = true; }
    void close() { open_ = false; }
    bool is_open() const { return open_; }

private:
    bool open_ = false;
};

class Cabin {
public:
    void arrive() {
        left_.open();
        right_.open();
    }
    void leave_ready() { left_.close(); }
    bool may_leave() const { return !left_.is_open() && !right_.is_open(); }

private:
    Door left_;
    Door right_;
};

int main() {
    Cabin c;
    c.arrive();
    c.leave_ready();
    std::cout << (c.may_leave() ? "go" : "wait") << "\n";
    return 0;
}
