// file: main.rs
mod counter;

#[global_allocator]
static COUNTING: counter::Counting = counter::Counting;

fn length_owned(name: String) -> usize {
    name.len()
}

fn length_borrowed(name: &str) -> usize {
    name.len()
}

fn main() {
    let name = String::from("Stonehaven");
    let mut total = 0;

    let before = counter::asks();
    for _ in 0..100 {
        total += length_owned(name.clone());
    }
    let middle = counter::asks();
    for _ in 0..100 {
        total += length_borrowed(&name);
    }
    let after = counter::asks();

    println!("total {}", total);
    println!("asking for a String: {} asks", middle - before);
    println!("borrowing a &str:    {} asks", after - middle);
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
