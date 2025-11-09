import { Component, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-nav-bar',
  imports: [RouterLink],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.scss',
})
export class NavBar {
  rtlLanguages = ['ar', 'he', 'fa', 'ur'];

  isMobile: boolean | undefined;
  @HostListener('window:resize', [])
  onResize() {
    this.isMobile = window.innerWidth < 768;
  }


  // Function to get text direction based on navigator.language
  get getTextDirectionFromNavigator() {
    // Get the language code, e.g., "ar-SA" -> "ar"
    const lang = navigator.language.split('-')[0];

    // Check if the language is RTL
    return this.rtlLanguages.includes(lang) ? 'rtl' : 'ltr';
  }
}
