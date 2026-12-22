#include <iostream>

void print_line() {
    std::cout << "!!!!!!!!\n";
}

void print_ok() {
    std::cout << "ok\n";
}

void print_alarm() {
    print_line();
    std::cout << "STOP\n";
    print_line();
}

int main() {
    int wind = 0;
    while (std::cin >> wind) {
        if (wind >= 60) {
            print_alarm();
        } else {
            print_ok();
        }
    }
    return 0;
}
