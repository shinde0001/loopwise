// file: main.rs
mod counter;

#[global_allocator]
static COUNTING: counter::Counting = counter::Counting;

fn main() {
    let ports = ["North Pier", "Ash Bay", "Old Mill", "Stonehaven", "Reed Point"];
    let mut longest = 0;

    let before = counter::asks();
    for _ in 0..100 {
        for p in ports {
            let mut line = String::new();
            line.push_str("Port: ");
            line.push_str(p);
            longest = longest.max(line.len());
        }
    }
    let middle = counter::asks();

    let mut line = String::with_capacity(32);
    for _ in 0..100 {
        for p in ports {
            line.clear();
            line.push_str("Port: ");
            line.push_str(p);
            longest = longest.max(line.len());
        }
    }
    let after = counter::asks();

    println!("longest line {}", longest);
    println!("a new String each time: {} asks", middle - before);
    println!("one buffer, cleared:    {} ask", after - middle);
}

// file: counter.rs
use std::alloc::{GlobalAlloc, Layout, System};
use std::sync::atomic::{AtomicUsize, Ordering};

pub struct Counting;

static ASKS: AtomicUsize = AtomicUsize::new(0);

unsafe impl GlobalAlloc for Counting {
    unsafe fn alloc(&self, layout: Layout) -> *mut u8 {
        ASKS.fetch_add(1, Ordering::Relaxed);
        unsafe { System.alloc(layout) }
    }

    unsafe fn dealloc(&self, ptr: *mut u8, layout: Layout) {
        unsafe { System.dealloc(ptr, layout) }
    }
}

pub fn asks() -> usize {
    ASKS.load(Ordering::Relaxed)
}
