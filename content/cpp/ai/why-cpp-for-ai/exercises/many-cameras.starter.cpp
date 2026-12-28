#include <iostream>

// The user types the number of cameras, pictures per second, width and height.
// Print "pixels per second: N". Then print "fits" if N is at most 500000000,
// and "too much" if it is more. The numbers can get large.
int main() {
    int cameras = 0;
    int pictures_per_second = 0;
    int width = 0;
    int height = 0;
    std::cin >> cameras >> pictures_per_second >> width >> height;
    int total = cameras * pictures_per_second * width * height;
    std::cout << "pixels per second: " << total << "\n";
    return 0;
}
